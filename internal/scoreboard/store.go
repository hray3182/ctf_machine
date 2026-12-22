package scoreboard

import (
	"crypto/sha256"
	"crypto/subtle"
	"encoding/csv"
	"encoding/hex"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"
	"unicode/utf8"
)

type StageDef struct {
	Stage    int    `json:"stage"`
	Key      string `json:"key"`
	Title    string `json:"title"`
	Subtitle string `json:"subtitle"`
	FlagHash string `json:"-"`
}

// Stages defines the four Corner pre-launch pentest stages and their flag SHA-256 hashes.
var Stages = []StageDef{
	{
		Stage:    1,
		Key:      "recon",
		Title:    "第 1 關",
		Subtitle: "隱藏後台入口",
		FlagHash: "b3708a590544d309ba34b0497c8fbcaa0989cf1f12f88a16ecbb515deed19ea4",
	},
	{
		Stage:    2,
		Key:      "login",
		Title:    "第 2 關",
		Subtitle: "後台帳密登入",
		FlagHash: "d8b441320a03766524256d8a643f7fe470eb11716f8c7e2270b4eba2528e76c3",
	},
	{
		Stage:    3,
		Key:      "traversal",
		Title:    "第 3 關",
		Subtitle: "備份外掛路徑穿越",
		FlagHash: "663adc02070487638676aa053b6ab160af1a7ef957003935b79cdc684d4cbbfb",
	},
	{
		Stage:    4,
		Key:      "restore",
		Title:    "第 4 關",
		Subtitle: "還原 API 權杖驗證",
		FlagHash: "ab7966394cfa8fb4312913e9a3bc1aef200c33904a3e6ae4ba0d2d291fa48496",
	},
}

type SolveRecord struct {
	Stage     int       `json:"stage"`
	StudentID string    `json:"student_id"`
	Name      string    `json:"name"`
	SolvedAt  time.Time `json:"solved_at"`
}

type StageEntry struct {
	Rank       int       `json:"rank"`
	StudentID  string    `json:"student_id"`
	Name       string    `json:"name"`
	SolvedAt   time.Time `json:"solved_at"`
	FirstBlood bool      `json:"first_blood"`
}

type StageBoard struct {
	Stage    int          `json:"stage"`
	Key      string       `json:"key"`
	Title    string       `json:"title"`
	Subtitle string       `json:"subtitle"`
	Count    int          `json:"count"`
	Entries  []StageEntry `json:"entries"`
}

type OverallEntry struct {
	Rank         int       `json:"rank"`
	StudentID    string    `json:"student_id"`
	Name         string    `json:"name"`
	Count        int       `json:"count"`
	Stages       []int     `json:"stages"`
	LastSolvedAt time.Time `json:"last_solved_at"`
}

type BoardSnapshot struct {
	Stages        []StageBoard   `json:"stages"`
	Overall       []OverallEntry `json:"overall"`
	TotalStudents int            `json:"total_students"`
	TotalSolves   int            `json:"total_solves"`
	ServerTime    time.Time      `json:"server_time"`
}

type SubmitResult struct {
	OK         bool   `json:"ok"`
	Duplicate  bool   `json:"duplicate,omitempty"`
	Stage      int    `json:"stage,omitempty"`
	StageTitle string `json:"stage_title,omitempty"`
	Rank       int    `json:"rank,omitempty"`
	FirstBlood bool   `json:"first_blood,omitempty"`
	Message    string `json:"message,omitempty"`
	Error      string `json:"error,omitempty"`
}

type persistedData struct {
	Version int           `json:"version"`
	Records []SolveRecord `json:"records"`
}

type Store struct {
	mu      sync.RWMutex
	path    string
	records []SolveRecord
	now     func() time.Time
}

func NewStore(path string) (*Store, error) {
	s := &Store{
		path: path,
		now:  func() time.Time { return time.Now().UTC() },
	}
	if path != "" {
		if err := s.load(); err != nil {
			return nil, err
		}
	}
	return s, nil
}

func (s *Store) load() error {
	raw, err := os.ReadFile(s.path)
	if errors.Is(err, os.ErrNotExist) {
		return nil
	}
	if err != nil {
		return err
	}
	if len(strings.TrimSpace(string(raw))) == 0 {
		return nil
	}
	var data persistedData
	if err := json.Unmarshal(raw, &data); err != nil {
		return fmt.Errorf("parse scoreboard file: %w", err)
	}
	s.records = data.Records
	return nil
}

func (s *Store) saveLocked() error {
	if s.path == "" {
		return nil
	}
	if dir := filepath.Dir(s.path); dir != "" && dir != "." {
		if err := os.MkdirAll(dir, 0o755); err != nil {
			return err
		}
	}
	payload, err := json.MarshalIndent(persistedData{
		Version: 1,
		Records: s.records,
	}, "", "  ")
	if err != nil {
		return err
	}
	tmp := s.path + ".tmp"
	if err := os.WriteFile(tmp, payload, 0o644); err != nil {
		return err
	}
	return os.Rename(tmp, s.path)
}

func matchFlag(flag string) (StageDef, bool) {
	sum := sha256.Sum256([]byte(flag))
	got := hex.EncodeToString(sum[:])
	for _, st := range Stages {
		if subtle.ConstantTimeCompare([]byte(got), []byte(st.FlagHash)) == 1 {
			return st, true
		}
	}
	return StageDef{}, false
}

func normalizeID(raw string) string {
	return strings.ToUpper(strings.TrimSpace(raw))
}

func (s *Store) Submit(studentID, name, flag string) (SubmitResult, error) {
	id := normalizeID(studentID)
	name = strings.TrimSpace(name)
	flag = strings.TrimSpace(flag)

	if id == "" || utf8.RuneCountInString(id) > 32 {
		return SubmitResult{Error: "請輸入有效的學號（1～32 字）。"}, nil
	}
	if name == "" || utf8.RuneCountInString(name) > 32 {
		return SubmitResult{Error: "請輸入有效的姓名（1～32 字）。"}, nil
	}
	if flag == "" || utf8.RuneCountInString(flag) > 128 {
		return SubmitResult{Error: "請貼上 Flag。"}, nil
	}

	st, ok := matchFlag(flag)
	if !ok {
		return SubmitResult{Error: "Flag 不正確，請確認大小寫與大括號是否完整。"}, nil
	}

	s.mu.Lock()
	defer s.mu.Unlock()

	rank := 1
	for _, rec := range s.records {
		if rec.Stage != st.Stage {
			continue
		}
		if rec.StudentID == id {
			// Compute existing rank for this student in this stage.
			existingRank := 1
			for _, other := range s.records {
				if other.Stage == st.Stage && other.SolvedAt.Before(rec.SolvedAt) {
					existingRank++
				}
			}
			return SubmitResult{
				OK:         true,
				Duplicate:  true,
				Stage:      st.Stage,
				StageTitle: st.Title + " · " + st.Subtitle,
				Rank:       existingRank,
				FirstBlood: existingRank == 1,
				Message:    fmt.Sprintf("你已經通過%s（目前第 %d 名），不重複計分。", st.Title, existingRank),
			}, nil
		}
		rank++
	}

	rec := SolveRecord{
		Stage:     st.Stage,
		StudentID: id,
		Name:      name,
		SolvedAt:  s.now(),
	}
	s.records = append(s.records, rec)
	// Update display name on earlier solves by the same student so typos stay consistent.
	for i := range s.records {
		if s.records[i].StudentID == id {
			s.records[i].Name = name
		}
	}
	if err := s.saveLocked(); err != nil {
		// Roll back in-memory append if persistence fails.
		s.records = s.records[:len(s.records)-1]
		return SubmitResult{}, err
	}

	msg := fmt.Sprintf("驗證通過！%s（%s）第 %d 名。", st.Title, st.Subtitle, rank)
	if rank == 1 {
		msg = fmt.Sprintf("FIRST BLOOD！搶下%s（%s）第 1 名！", st.Title, st.Subtitle)
	}
	return SubmitResult{
		OK:         true,
		Stage:      st.Stage,
		StageTitle: st.Title + " · " + st.Subtitle,
		Rank:       rank,
		FirstBlood: rank == 1,
		Message:    msg,
	}, nil
}

func (s *Store) Snapshot() BoardSnapshot {
	s.mu.RLock()
	defer s.mu.RUnlock()

	byStage := make(map[int][]SolveRecord, len(Stages))
	type studentAgg struct {
		id     string
		name   string
		stages map[int]time.Time
		last   time.Time
	}
	students := make(map[string]*studentAgg)

	for _, rec := range s.records {
		byStage[rec.Stage] = append(byStage[rec.Stage], rec)
		agg, ok := students[rec.StudentID]
		if !ok {
			agg = &studentAgg{
				id:     rec.StudentID,
				name:   rec.Name,
				stages: make(map[int]time.Time),
			}
			students[rec.StudentID] = agg
		}
		agg.name = rec.Name
		agg.stages[rec.Stage] = rec.SolvedAt
		if rec.SolvedAt.After(agg.last) {
			agg.last = rec.SolvedAt
		}
	}

	stageBoards := make([]StageBoard, 0, len(Stages))
	for _, st := range Stages {
		recs := append([]SolveRecord(nil), byStage[st.Stage]...)
		sort.SliceStable(recs, func(i, j int) bool {
			return recs[i].SolvedAt.Before(recs[j].SolvedAt)
		})
		entries := make([]StageEntry, 0, len(recs))
		for i, r := range recs {
			entries = append(entries, StageEntry{
				Rank:       i + 1,
				StudentID:  r.StudentID,
				Name:       r.Name,
				SolvedAt:   r.SolvedAt,
				FirstBlood: i == 0,
			})
		}
		stageBoards = append(stageBoards, StageBoard{
			Stage:    st.Stage,
			Key:      st.Key,
			Title:    st.Title,
			Subtitle: st.Subtitle,
			Count:    len(entries),
			Entries:  entries,
		})
	}

	overall := make([]OverallEntry, 0, len(students))
	for _, agg := range students {
		list := make([]int, 0, len(agg.stages))
		for st := range agg.stages {
			list = append(list, st)
		}
		sort.Ints(list)
		overall = append(overall, OverallEntry{
			StudentID:    agg.id,
			Name:         agg.name,
			Count:        len(list),
			Stages:       list,
			LastSolvedAt: agg.last,
		})
	}
	sort.Slice(overall, func(i, j int) bool {
		if overall[i].Count != overall[j].Count {
			return overall[i].Count > overall[j].Count
		}
		if !overall[i].LastSolvedAt.Equal(overall[j].LastSolvedAt) {
			return overall[i].LastSolvedAt.Before(overall[j].LastSolvedAt)
		}
		return overall[i].StudentID < overall[j].StudentID
	})
	for i := range overall {
		overall[i].Rank = i + 1
	}

	return BoardSnapshot{
		Stages:        stageBoards,
		Overall:       overall,
		TotalStudents: len(students),
		TotalSolves:   len(s.records),
		ServerTime:    s.now(),
	}
}

func (s *Store) Reset() error {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.records = nil
	return s.saveLocked()
}

func (s *Store) WriteCSV(w io.Writer) error {
	s.mu.RLock()
	defer s.mu.RUnlock()

	loc := time.FixedZone("CST", 8*3600)
	type row struct {
		id     string
		name   string
		stages map[int]time.Time
		last   time.Time
	}
	byID := make(map[string]*row)
	for _, rec := range s.records {
		r, ok := byID[rec.StudentID]
		if !ok {
			r = &row{id: rec.StudentID, name: rec.Name, stages: make(map[int]time.Time)}
			byID[rec.StudentID] = r
		}
		r.name = rec.Name
		r.stages[rec.Stage] = rec.SolvedAt
		if rec.SolvedAt.After(r.last) {
			r.last = rec.SolvedAt
		}
	}
	rows := make([]*row, 0, len(byID))
	for _, r := range byID {
		rows = append(rows, r)
	}
	sort.Slice(rows, func(i, j int) bool {
		if len(rows[i].stages) != len(rows[j].stages) {
			return len(rows[i].stages) > len(rows[j].stages)
		}
		if !rows[i].last.Equal(rows[j].last) {
			return rows[i].last.Before(rows[j].last)
		}
		return rows[i].id < rows[j].id
	})

	// UTF-8 BOM for Excel on Windows.
	if _, err := w.Write([]byte{0xEF, 0xBB, 0xBF}); err != nil {
		return err
	}
	cw := csv.NewWriter(w)
	header := []string{"名次", "學號", "姓名", "過關數", "第1關時間", "第2關時間", "第3關時間", "第4關時間"}
	if err := cw.Write(header); err != nil {
		return err
	}
	for i, r := range rows {
		fmtTime := func(stage int) string {
			t, ok := r.stages[stage]
			if !ok {
				return ""
			}
			return t.In(loc).Format("2006-01-02 15:04:05")
		}
		rec := []string{
			fmt.Sprintf("%d", i+1),
			r.id,
			r.name,
			fmt.Sprintf("%d", len(r.stages)),
			fmtTime(1),
			fmtTime(2),
			fmtTime(3),
			fmtTime(4),
		}
		if err := cw.Write(rec); err != nil {
			return err
		}
	}
	cw.Flush()
	return cw.Error()
}
