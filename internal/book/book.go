// Package book assembles the standalone pop-up book from the original archive.
package book

import (
	"crypto/sha256"
	"embed"
	"encoding/json"
	"fmt"
	"io"
	"io/fs"
	"net/http"
	"os"
	"strings"
	"unicode/utf8"

	"storyctf/internal/story"
	"storyctf/internal/webassets"
)

//go:embed www/* kit/*.txt kit/*.py kit/*.html kit/*.js
var files embed.FS

const maxProof = 64 << 10

// Answers are replayed on restore. Nothing is shared across browser profiles.
type Proof struct {
	Web     bool     `json:"web,omitempty"`
	Guess   int      `json:"guess"`
	Dates   []string `json:"dates"`
	Job     *packet  `json:"job,omitempty"`
	Reply   string   `json:"reply,omitempty"`
	Pins    []int    `json:"pins"`
	Pawn    int      `json:"pawn"`
	Opened  bool     `json:"opened"`
	Lines   []int    `json:"lines"`
	Reverse bool     `json:"reverse"`
	Finish  bool     `json:"finish"`
	Search  string   `json:"search,omitempty"`
	Match   int      `json:"match,omitempty"`
}

type line struct {
	Index int    `json:"id"`
	Time  string `json:"time"`
	Who   string `json:"who"`
	Text  string `json:"text,omitempty"`
	Image string `json:"image,omitempty"`
	Alt   string `json:"alt,omitempty"`
}

type paper struct {
	Date  string `json:"date"`
	Lines []line `json:"lines"`
}

type page struct {
	Stage   string       `json:"stage"`
	Problem string       `json:"problem,omitempty"`
	Start   paper        `json:"start"`
	Archive []paper      `json:"days,omitempty"`
	Draft   *story.Draft `json:"draft,omitempty"`
	Record  *story.Entry `json:"record,omitempty"`
	Monday  *paper       `json:"monday,omitempty"`
	Results []line       `json:"results,omitempty"`
	Job     *packet      `json:"job,omitempty"`
	Ink     []point      `json:"ink,omitempty"`
	Return  *paper       `json:"later,omitempty"`
	Ticket  string       `json:"ticket,omitempty"`
}

type volume struct {
	start, monday, later paper
	archive              []paper
	draft                story.Draft
	record               story.Entry
	dates                [3]string
	edges                [2]int
	replies              []line
	photos               map[string]bool
}

func assemble() (*volume, error) {
	a, err := story.Load()
	if err != nil {
		return nil, err
	}
	b := &volume{photos: make(map[string]bool)}
	// Keep only the dated leaves used by the book. Adjacent conversations
	// share some of the same words; the speaker and context matter.
	extract := func(date, first, last string) paper {
		p := paper{Date: date}
		for _, m := range a.Messages {
			if strings.ReplaceAll(m.Date()[5:], "-", "") != date || m.Clock() < first || m.Clock() > last {
				continue
			}
			if m.Text == "" && m.Img == "" {
				continue
			}
			p.Lines = append(p.Lines, line{m.Index, m.Clock(), m.Sender(), m.Text, m.Img, m.Alt})
			if m.Img != "" {
				b.photos[m.Img] = true
			}
		}
		return p
	}
	b.start = extract("0925", "19:30", "19:51")
	b.monday = extract("0918", "22:40", "23:02")
	b.later = extract("1112", "22:07", "22:07")
	for _, m := range a.Messages {
		if m.At > "2023-09-25 19:51" && m.From == "her" && m.Text != "" {
			b.replies = append(b.replies, line{Index: m.Index, Time: m.At[5:], Who: m.Sender(), Text: m.Text})
		}
	}
	for _, date := range strings.Fields("0712 0715 0722 0729 0810 0815 0819 0822 0828 0903 0913") {
		p := extract(date, "00:00", "23:59")
		if len(p.Lines) == 0 {
			return nil, fmt.Errorf("missing leaf %s", date)
		}
		b.archive = append(b.archive, p)
		for _, l := range p.Lines {
			switch l.Text {
			case "你明明住反方向":
				b.dates[0] = date
			case "第一個週三 ✅":
				b.dates[1] = date
			case "你明明有打呼 😂":
				b.dates[2] = date
			}
		}
	}
	for _, l := range b.monday.Lines {
		switch l.Text {
		case "開了":
			b.edges[0] = l.Index
		case "我到家了":
			b.edges[1] = l.Index
		}
	}
	for _, d := range story.Drafts {
		if d.ID == "0925" {
			b.draft = d
		}
	}
	for _, r := range story.Log {
		if r.Date() == "09-25" {
			b.record = r
		}
	}
	if len(b.start.Lines) != 6 || len(b.later.Lines) != 2 || b.edges[0] == 0 || b.edges[1] <= b.edges[0] || b.draft.Body == "" || b.record.At == "" {
		return nil, fmt.Errorf("incomplete story for the book")
	}
	for _, d := range b.dates {
		if d == "" {
			return nil, fmt.Errorf("missing meeting in the book")
		}
	}
	return b, nil
}

func (b *volume) read(p Proof) (out page) {
	out = page{Stage: "read", Start: b.start}
	if p.Guess < 1 || p.Guess > 9 {
		return
	}
	out.Stage = "find"
	out.Archive = b.archive
	if len(p.Dates) == 0 {
		return
	}
	if len(p.Dates) != 3 || [3]string(p.Dates) != b.dates {
		out.Problem = "日期對不上。請核對三張票根。"
		return
	}
	out.Stage = "press"
	if p.Job == nil {
		job, err := prepare(b.dates, p.Web)
		if err != nil {
			out.Problem = "這次沒能取出列印檔，請再試一次。"
			out.Stage = "find"
			return
		}
		out.Job = job
		return
	}
	out.Job = p.Job
	if !p.Job.forEdition(p.Web) {
		out.Problem = "這份列印檔和目前的版本不符。請回主機重新取件。"
		return
	}
	if p.Reply == "" {
		return
	}
	out.Ink, out.Problem = p.Job.verify(b.dates, p.Reply)
	if out.Problem != "" {
		return
	}
	out.Job = nil
	out.Stage = "align"
	if len(p.Pins) == 0 {
		return
	}
	// Cells run left-to-right, top-to-bottom, starting at 1.
	if len(p.Pins) != 4 || [4]int(p.Pins) != [4]int{5, 8, 6, 9} {
		out.Problem = "透明片還沒對齊。"
		return
	}
	if p.Pawn != p.Pins[3] {
		out.Problem = "透明片對齊了，紙人的位置還不對。"
		return
	}
	out.Stage = "window"
	out.Draft = &b.draft
	out.Record = &b.record
	if !p.Opened {
		return
	}
	out.Stage = "thread"
	out.Monday = &b.monday
	if len(p.Lines) == 0 {
		return
	}
	if len(p.Lines) != 2 || [2]int(p.Lines) != b.edges {
		out.Problem = "這兩句對不上她走回家的那段時間。"
		return
	}
	out.Stage = "pull"
	if !p.Reverse {
		return
	}
	out.Stage = "reverse"
	if !p.Finish {
		return
	}
	out.Stage = "compare"
	if p.Search == "" {
		return
	}
	word := strings.TrimSpace(p.Search)
	if utf8.RuneCountInString(word) != 2 || !(strings.Contains(b.start.Lines[2].Text, word) || strings.Contains(b.start.Lines[3].Text, word)) {
		out.Problem = "請從阿哲當晚的回覆裡挑兩個連在一起的字。"
		return
	}
	found := false
	for _, l := range b.replies {
		if strings.Contains(l.Text, word) {
			out.Results = append(out.Results, l)
			if l.Index == p.Match && l.Index == b.later.Lines[0].Index {
				found = true
			}
		}
	}
	if !found {
		if p.Match != 0 {
			out.Problem = "這句說的是別的事。"
		}
		return
	}
	out.Stage = "end"
	out.Results = nil
	out.Return = &b.later
	out.Ticket = fmt.Sprintf("FLAG{CORNER_%s_%s_%s_%s}", b.dates[0], b.dates[1], b.dates[2], strings.ReplaceAll(b.start.Lines[4].Time, ":", ""))
	if p.Web {
		receipt := sha256.Sum256([]byte(strings.TrimSpace(p.Reply)))
		out.Ticket = fmt.Sprintf("FLAG{R03_WEB_%X}", receipt[:8])
	}
	return
}

func Handler(dev bool) (http.Handler, error) {
	b, err := assemble()
	if err != nil {
		return nil, err
	}
	www, err := fs.Sub(files, "www")
	if err != nil {
		return nil, err
	}
	if dev {
		www = os.DirFS("internal/book/www")
	}
	mux := http.NewServeMux()
	mux.Handle("GET /", http.FileServerFS(www))
	mux.HandleFunc("GET /starter.js", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/javascript; charset=utf-8")
		w.Header().Set("Cache-Control", "no-store")
		http.ServeFileFS(w, r, files, "kit/starter.js")
	})
	assets := http.FileServerFS(webassets.FS)
	for _, name := range []string{"corner-serif.woff2", "corner.svg"} {
		mux.Handle("GET /assets/"+name, assets)
	}
	photos := http.FileServerFS(webassets.Photos)
	for file := range b.photos {
		mux.Handle("GET /photos/"+file, photos)
	}
	post := func(w http.ResponseWriter, r *http.Request) {
		var p Proof
		r.Body = http.MaxBytesReader(w, r.Body, maxProof)
		var input io.Reader = r.Body
		if r.URL.Path == "/proof" {
			if err := r.ParseForm(); err != nil {
				http.Error(w, "invalid print request", http.StatusBadRequest)
				return
			}
			input = strings.NewReader(r.PostForm.Get("proof"))
		}
		decoder := json.NewDecoder(input)
		decoder.DisallowUnknownFields()
		if decoder.Decode(&p) != nil || decoder.Decode(&struct{}{}) != io.EOF {
			http.Error(w, "invalid page", http.StatusBadRequest)
			return
		}
		w.Header().Set("Cache-Control", "no-store")
		if r.URL.Path == "/kit" || r.URL.Path == "/proof" {
			if p.Job == nil || !p.Job.forEdition(p.Web) || len(p.Dates) != 3 || [3]string(p.Dates) != b.dates {
				http.Error(w, "no job", http.StatusBadRequest)
				return
			}
			if r.URL.Path == "/proof" {
				html, err := b.proofSheet(p.Job)
				if err != nil {
					http.Error(w, "invalid print proof", http.StatusBadRequest)
					return
				}
				w.Header().Set("Content-Type", "text/html; charset=utf-8")
				_, _ = w.Write(html)
				return
			}
			w.Header().Set("Content-Type", "application/zip")
			w.Header().Set("Content-Disposition", `attachment; filename="corner-R03.zip"`)
			if err := b.archiveJob(w, p.Job); err != nil {
				http.Error(w, "cannot export print job", http.StatusBadRequest)
			}
			return
		}
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		_ = json.NewEncoder(w).Encode(b.read(p))
	}
	mux.HandleFunc("POST /page", post)
	mux.HandleFunc("POST /kit", post)
	mux.HandleFunc("POST /proof", post)
	return mux, nil
}
