// Package story assembles the read-only contents of the restored phone and site.
package story

import (
	_ "embed"
	"encoding/json"
	"fmt"
	"sort"
	"strings"
	"time"
)

// The offline mock-up loads the same literal as a classic script. Never serve
// this file as a public web asset, or interpret it as executable code in Go.
//
//go:embed messages.js
var source string

type Message struct {
	At     string `json:"at"`
	From   string `json:"from"`
	Text   string `json:"text"`
	Img    string `json:"img"`
	Alt    string `json:"alt"`
	Post   *Post  `json:"post"`
	Call   string `json:"call"`
	Dur    string `json:"dur"`
	Unsent bool   `json:"unsent"`
	React  string `json:"react"`
	Seen   bool   `json:"seen"`
	Index  int    `json:"-"`
	Day    string `json:"-"`
	Stamp  string `json:"-"`
	First  bool   `json:"-"`
	Last   bool   `json:"-"`
}

type Post struct {
	Who     string `json:"who"`
	Title   string `json:"title"`
	Excerpt string `json:"excerpt"`
}

type Day struct {
	ID, Label string
	Start     int
}

type Archive struct {
	Messages []Message
	Days     []Day
	Photos   []Message
}

func (m Message) Clock() string { return m.At[11:] }
func (m Message) Date() string  { return m.At[:10] }
func (m Message) Sender() string {
	if m.From == "me" {
		return "阿哲"
	}
	return "小芸"
}

// Load treats phone times as written. They are never converted to the
// timezone of the computer currently displaying the backup.
func Load() (*Archive, error) {
	var conversations map[string]struct {
		Label    string    `json:"label"`
		Messages []Message `json:"messages"`
	}
	literal := strings.TrimSuffix(strings.TrimPrefix(strings.TrimSpace(source), "const CONVOS = "), ";")
	d := json.NewDecoder(strings.NewReader(literal))
	d.DisallowUnknownFields()
	if err := d.Decode(&conversations); err != nil {
		return nil, fmt.Errorf("phone archive: %w", err)
	}
	keys := make([]string, 0, len(conversations))
	for k := range conversations {
		keys = append(keys, k)
	}
	sort.Strings(keys)
	var a Archive
	var prev time.Time
	for _, k := range keys {
		for _, m := range conversations[k].Messages {
			at, err := time.Parse("2006-01-02 15:04", m.At)
			if err != nil || at.Before(prev) || (m.From != "me" && m.From != "her") {
				return nil, fmt.Errorf("invalid message in %s at %q", k, m.At)
			}
			m.Index = len(a.Messages)
			m.Day = at.Format("0102")
			m.First, m.Last = true, true
			if len(a.Days) == 0 || m.Day != a.Days[len(a.Days)-1].ID {
				label := fmt.Sprintf("%d 月 %d 日（%s）", at.Month(), at.Day(), []string{"日", "一", "二", "三", "四", "五", "六"}[at.Weekday()])
				a.Days = append(a.Days, Day{m.Day, label, m.Index})
				m.Stamp = label + "  " + m.Clock()
			} else if at.Sub(prev) >= 10*time.Minute {
				m.Stamp = m.Clock()
			} else if p := &a.Messages[m.Index-1]; p.From == m.From && !p.Unsent && !m.Unsent && !p.Seen {
				m.First, p.Last = false, false
			}
			if m.Img != "" {
				a.Photos = append(a.Photos, m)
			}
			a.Messages = append(a.Messages, m)
			prev = at
		}
	}
	return &a, nil
}

type Entry struct {
	At, Type, What, Note string
}

func (e Entry) Date() string  { return e.At[5:10] }
func (e Entry) Clock() string { return e.At[11:] }

// Link to the last message from the same day at or before the update.
// When a post predates that day's chat, link to the first message instead.
func (a *Archive) Match(at string) int {
	i := sort.Search(len(a.Messages), func(i int) bool { return a.Messages[i].At >= at })
	if i < len(a.Messages) && a.Messages[i].At == at {
		return i
	}
	if i > 0 && a.Messages[i-1].Date() == at[:10] {
		return i - 1
	}
	if i < len(a.Messages) && a.Messages[i].Date() == at[:10] {
		return i
	}
	return -1
}

var Log = []Entry{
	{"2023-08-15 20:31", "deploy", "角落，初版上線", "名字是她取的"},
	{"2023-08-17 22:05", "deploy", "首頁換上咖啡廳的照片", ""},
	{"2023-08-28 22:10", "deploy", "更新 404 頁面", "牠叫 404"},
	{"2023-08-30 20:48", "deploy", "新增文章〈WordPress 不要用預設密碼〉", ""},
	{"2023-09-12 21:27", "note", "21:05 小芸來訪 未處理", ""},
	{"2023-09-25 20:14", "deploy", "調整版面", "家用電腦"},
	{"2023-10-03 21:05", "deploy", "更新外掛 Corner Backup", "家用電腦"},
	{"2023-10-17 21:20", "deploy", "修正備份排程", "家用電腦"},
	{"2023-10-26 23:40", "deploy", "轉貼〈焦慮型 × 逃避型〉", ""},
	{"2023-10-31 19:38", "incident", "wp-login.php 大量登入失敗", "未處理"},
	{"2023-11-04 01:20", "deploy", "修正登入頁的錯誤訊息", "家用電腦"},
	{"2023-11-12 23:58", "deploy", "最後一次部署", "謝謝你取的名字"},
	{"2023-11-26 03:14", "incident", "admin 登入成功", "來源不明"},
	{"2023-11-26 03:15", "incident", "網站內容被清空", "文章數 0"},
}

func LogText() string {
	var b strings.Builder
	for _, e := range Log {
		fmt.Fprintf(&b, "[%s] %-8s %s", e.At, e.Type, e.What)
		if e.Note != "" {
			fmt.Fprintf(&b, "  %s", e.Note)
		}
		b.WriteByte('\n')
	}
	return b.String()
}
