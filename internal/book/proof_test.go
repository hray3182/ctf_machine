package book

import (
	"archive/zip"
	"bytes"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"net/url"
	"slices"
	"strings"
	"testing"
)

func TestWebPaper(t *testing.T) {
	b := bind(t)
	p := Proof{Web: true, Guess: 4, Dates: b.dates[:]}
	page := b.read(p)
	if page.Stage != "press" || page.Job == nil || page.Problem != "" {
		t.Fatalf("missing Web job: %s", page.Problem)
	}
	job := page.Job
	if !job.validLayout() || job.Reels != nil || len(job.path()) != 257 {
		t.Fatal("invalid Web press setup")
	}
	for _, d := range p.Dates {
		strip, order := paperStrip(job.Layout, d)
		if slices.IsSorted(order) {
			t.Fatal("unshuffled markup")
		}
		sorted := slices.Clone(order)
		slices.Sort(sorted)
		for i, n := range sorted {
			if n != i {
				t.Fatal("missing data element")
			}
		}
		again, ranks := paperStrip(job.Layout, d)
		if again != strip || !slices.Equal(order, ranks) {
			t.Fatal("layout did not survive reload")
		}
	}
	p.Job = job
	p.Reply = restoreJob(t, job, b.dates)
	if len(p.Reply) <= 4096 || len(p.Reply) > maxJWE {
		t.Fatal("wrong Web job size")
	}
	out := b.read(p)
	if out.Stage != "align" || !slices.Equal(out.Ink, pressArt) || out.Ticket != "" {
		t.Fatal("Web plot was not verified", out.Problem)
	}
	p.Pins = []int{5, 8, 6, 9}
	p.Pawn = 9
	p.Opened = true
	p.Lines = b.edges[:]
	p.Reverse = true
	p.Finish = true
	p.Search = "加班"
	p.Match = b.later.Lines[0].Index
	sum := sha256.Sum256([]byte(p.Reply))
	receipt := fmt.Sprintf("FLAG{R03_WEB_%X}", sum[:8])
	if b.read(p).Ticket != receipt {
		t.Fatal("missing Web receipt")
	}
	p.Reply += "\r\n"
	if b.read(p).Ticket != receipt {
		t.Fatal("a final newline should not alter the receipt")
	}
	reject := func(q Proof) {
		t.Helper()
		got := b.read(q)
		if got.Stage != "press" || got.Problem == "" || got.Ticket != "" || got.Ink != nil || got.Draft != nil {
			t.Errorf("accepted mismatched or corrupt print job: %s", got.Stage)
		}
	}
	bad := p
	bad.Web = false
	reject(bad)
	bad = p
	altered := *p.Job
	altered.Layout = "broken"
	bad.Job = &altered
	reject(bad)
	altered = *p.Job
	altered.Reels = map[string]string{"fake": "fake"}
	reject(bad)
	bad = p
	bad.Job = b.read(Proof{Web: true, Guess: 7, Dates: b.dates[:]}).Job
	if bad.Job.Layout == p.Job.Layout || bad.Job.Salt == p.Job.Salt {
		t.Fatal("new run reused a layout or salt")
	}
	reject(bad)
	bad = p
	bad.Job = b.read(Proof{Guess: 7, Dates: b.dates[:]}).Job
	bad.Reply = restoreJob(t, bad.Job, b.dates)
	reject(bad)
	bad.Web = false
	if got := b.read(bad); got.Stage != "end" || strings.Contains(got.Ticket, "_WEB_") {
		t.Fatal("old receipt failed")
	}
}

func TestWebExports(t *testing.T) {
	b := bind(t)
	h, err := Handler(false)
	if err != nil {
		t.Fatal(err)
	}
	post := func(path string, p Proof) *httptest.ResponseRecorder {
		t.Helper()
		data, err := json.Marshal(p)
		if err != nil {
			t.Fatal(err)
		}
		content := "application/json"
		if path == "/proof" {
			content = "application/x-www-form-urlencoded"
			data = []byte(url.Values{"proof": {string(data)}}.Encode())
		}
		w := httptest.NewRecorder()
		r := httptest.NewRequest("POST", path, bytes.NewReader(data))
		r.Header.Set("Content-Type", content)
		h.ServeHTTP(w, r)
		return w
	}
	p := Proof{Guess: 4, Web: true, Dates: b.dates[:]}
	if post("/proof", p).Code != 400 {
		t.Fatal("missing job accepted")
	}
	p.Job = b.read(p).Job
	sheet := post("/proof", p)
	if sheet.Code != 200 || !strings.HasPrefix(sheet.Header().Get("Content-Type"), "text/html") || sheet.Header().Get("Cache-Control") != "no-store" {
		t.Fatal("could not view proof")
	}
	html := sheet.Body.String()
	if strings.Count(html, "<data value=") != 48 || strings.Contains(html, "ZgotmplZ") || !strings.Contains(html, "@media print") {
		t.Fatal("missing or invalid print layout")
	}
	if strings.Contains(html, "FLAG{") || strings.Contains(html, b.later.Lines[1].Text) {
		t.Fatal("premature reveal")
	}
	public := httptest.NewRecorder()
	h.ServeHTTP(public, httptest.NewRequest("GET", "/starter.js", nil))
	if public.Code != http.StatusOK {
		t.Fatal("missing script")
	}
	kit := post("/kit", p)
	if kit.Code != 200 {
		t.Fatal(kit.Code)
	}
	zipFile, err := zip.NewReader(bytes.NewReader(kit.Body.Bytes()), int64(kit.Body.Len()))
	if err != nil {
		t.Fatal(err)
	}
	entries := map[string]string{}
	for _, f := range zipFile.File {
		rc, err := f.Open()
		if err != nil {
			t.Fatal(err)
		}
		data, err := io.ReadAll(rc)
		rc.Close()
		if err != nil {
			t.Fatal(err)
		}
		entries[f.Name] = string(data)
	}
	if len(entries) != 7 || entries["proof.html"] != html || entries["starter.js"] != public.Body.String() || entries["queue.jwe"] != p.Job.Queue || entries["sample.jwe"] != p.Job.Sample {
		t.Fatal("offline copy differs from live proof")
	}
	for _, name := range []string{"starter.py", "starter.js", "README.txt"} {
		if entries[name] == "" || strings.Contains(entries[name], "START") || strings.Contains(entries[name], "getComputedStyle") {
			t.Errorf("missing starter or leaked solution in %s", name)
		}
	}
	var meta map[string]any
	if err = json.Unmarshal([]byte(entries["job.json"]), &meta); err != nil {
		t.Fatal(err)
	}
	if meta["source"] != "proof.html" || meta["points"] != float64(257) || meta["reels"] != nil || meta["layout"] != nil {
		t.Fatal("wrong public manifest")
	}
	p.Reply = restoreJob(t, p.Job, b.dates)
	response := post("/page", p)
	var current page
	if err = json.Unmarshal(response.Body.Bytes(), &current); err != nil || response.Code != 200 || current.Stage != "align" {
		t.Fatal("valid Web request failed")
	}
	p.Web = false
	if post("/proof", p).Code != 400 || post("/kit", p).Code != 400 {
		t.Fatal("wrong edition accepted")
	}
}
