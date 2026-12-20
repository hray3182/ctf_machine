package book

import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func bind(t *testing.T) *volume {
	t.Helper()
	b, err := assemble()
	if err != nil {
		t.Fatal(err)
	}
	return b
}

func TestArchive(t *testing.T) {
	b := bind(t)
	if b.start.Lines[2].Text != "今天要加班" || b.start.Lines[4].Text != "好 辛苦了 ❤️" ||
		b.later.Lines[1].Text != "我都看得到你在家" || !strings.Contains(b.draft.Body, "我六點半就到家了") ||
		b.record.Clock() != "20:14" || b.record.Note != "家用電腦" {
		t.Fatal("story anchors no longer agree")
	}
	if b.dates != [3]string{"0729", "0913", "0722"} {
		t.Fatal("a ticket no longer has its matching conversation")
	}
	for day, meet := range map[string]string{"0729": "捷運站 2 號出口", "0913": "學校門口", "0722": "電影院門口"} {
		var found bool
		for _, p := range b.archive {
			if p.Date != day {
				continue
			}
			for _, l := range p.Lines {
				if strings.Contains(l.Text, meet) {
					found = true
				}
			}
		}
		if !found {
			t.Errorf("meeting point for %s not found", day)
		}
	}
	if b.monday.Lines[10].Index != b.edges[0] || b.monday.Lines[11].Index != b.edges[1] ||
		b.monday.Lines[10].Time != "22:47" || b.monday.Lines[11].Time != "23:01" {
		t.Fatal("the sliding page no longer matches the conversation")
	}
}

func TestNoSkippedReveal(t *testing.T) {
	b := bind(t)
	p := Proof{Match: b.later.Lines[0].Index, Search: "加班"}
	check := func(stage string, err bool) {
		t.Helper()
		got := b.read(p)
		if got.Stage != stage || (got.Problem != "") != err {
			t.Fatalf("expected %s (problem %t), got %s (%q)", stage, err, got.Stage, got.Problem)
		}
		if stage != "end" && (got.Return != nil || got.Ticket != "") {
			t.Fatalf("leaked ending in %s", stage)
		}
		if (stage == "read" || stage == "find" || stage == "press" || stage == "align") && (got.Draft != nil || got.Record != nil || got.Monday != nil) {
			t.Fatalf("leaked window in %s", stage)
		}
		if stage != "compare" && len(got.Results) != 0 {
			t.Fatalf("leaked later conversation in %s", stage)
		}
	}
	check("read", false)
	p.Guess = 10
	check("read", false)
	p.Guess = 4
	check("find", false)
	p.Dates = []string{"0722", "0729", "0913"}
	check("find", true)
	p.Dates = b.dates[:]
	check("press", false)
	p.Job = b.read(p).Job
	p.Reply = p.Job.Queue
	check("press", true)
	p.Reply = restoreJob(t, p.Job, b.dates)
	check("align", false)
	p.Pins = []int{5, 6, 8, 9}
	p.Pawn = 9
	check("align", true)
	p.Pins = []int{5, 8, 6, 9}
	p.Pawn = 4
	check("align", true)
	p.Pawn = 9
	check("window", false)
	p.Opened = true
	check("thread", false)
	p.Lines = []int{b.edges[0] - 1, b.edges[1]}
	check("thread", true)
	p.Lines = b.edges[:]
	check("pull", false)
	p.Reverse = true
	check("reverse", false)
	p.Finish = true
	p.Match = 0
	p.Search = ""
	check("compare", false)
	p.Search = "在家"
	check("compare", true)
	p.Search = "今天"
	check("compare", false)
	wrong := b.read(p)
	if len(wrong.Results) < 2 {
		t.Fatal("a plausible alternative should produce real results")
	}
	p.Match = wrong.Results[0].Index
	check("compare", true)
	p.Search = "加班"
	check("compare", true)
	p.Match = b.later.Lines[0].Index
	check("end", false)
	for guess := 1; guess <= 9; guess++ {
		p.Guess = guess
		out := b.read(p)
		if out.Return == nil || out.Ticket == "" || p.Guess != guess {
			t.Fatal("the first guess must never be a gate")
		}
	}
}

func TestOneFilmRegistration(t *testing.T) {
	b := bind(t)
	job, err := prepare(b.dates, false)
	if err != nil {
		t.Fatal(err)
	}
	reply := restoreJob(t, job, b.dates)
	for _, start := range []int{1, 9} {
		var valid int
		for _, offset := range []int{1, 2, 4, 5} {
			holes := [4]int{offset, offset + 1, offset + 4, offset + 3}
			for i := 0; i < 4; i++ {
				for _, d := range []int{1, 3} {
					pins := []int{holes[i], holes[(i+d)%4], holes[(i+4-d)%4], holes[(i+2)%4]}
					if b.read(Proof{Guess: start, Dates: b.dates[:], Job: job, Reply: reply, Pins: pins, Pawn: pins[3]}).Stage == "window" {
						valid++
					}
				}
			}
		}
		if valid != 1 {
			t.Fatalf("found %d valid placements", valid)
		}
	}
}

func TestBookHTTP(t *testing.T) {
	h, err := Handler(false)
	if err != nil {
		t.Fatal(err)
	}
	for _, path := range []string{"/", "/book.css", "/book.js", "/stills/portrait.jpg", "/photos/0828-cat.webp", "/assets/corner-serif.woff2"} {
		w := httptest.NewRecorder()
		h.ServeHTTP(w, httptest.NewRequest("GET", path, nil))
		if w.Code != http.StatusOK || w.Body.Len() == 0 {
			t.Errorf("missing asset %s", path)
		}
	}
	for _, body := range []string{"{} {}", "{", `{"unexpected":true}`, strings.Repeat(" ", maxProof+1) + "{}"} {
		w := httptest.NewRecorder()
		h.ServeHTTP(w, httptest.NewRequest("POST", "/page", strings.NewReader(body)))
		if w.Code != 400 {
			t.Error("invalid input accepted")
		}
	}
	initial := httptest.NewRecorder()
	h.ServeHTTP(initial, httptest.NewRequest("POST", "/page", strings.NewReader("{}")))
	var data map[string]json.RawMessage
	if err := json.Unmarshal(initial.Body.Bytes(), &data); err != nil || len(data) != 2 || string(data["stage"]) != `"read"` {
		t.Errorf("initial view should contain only the opening and stage")
	}
}
