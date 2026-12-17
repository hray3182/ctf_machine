package story

import (
	"fmt"
	"io/fs"
	"strings"
	"testing"
	"time"

	"storyctf/internal/webassets"
)

func loadStory(t *testing.T) *Archive {
	t.Helper()
	a, err := Load()
	if err != nil {
		t.Fatal(err)
	}
	return a
}

func TestArchive(t *testing.T) {
	a := loadStory(t)
	if len(a.Messages) != 978 || len(a.Days) != 67 || len(a.Photos) != 17 {
		t.Fatalf("unexpected archive size: %d messages, %d days, %d photos", len(a.Messages), len(a.Days), len(a.Photos))
	}
	if a.Days[0].ID != "0708" || a.Days[len(a.Days)-1].ID != "1112" {
		t.Fatal("expected the July 8 to November 12 conversations")
	}
	day := 0
	for i, m := range a.Messages {
		if i != m.Index {
			t.Fatalf("broken message link at %d", i)
		}
		kinds := 0
		for _, ok := range []bool{m.Text != "", m.Img != "", m.Call != "", m.Post != nil, m.Unsent} {
			if ok {
				kinds++
			}
		}
		if kinds != 1 {
			t.Errorf("message %d has %d types", i, kinds)
		}
		if i == 0 || a.Messages[i-1].Day != m.Day {
			d := a.Days[day]
			if !m.First || d.Start != i || d.ID != m.Day || !strings.Contains(m.Stamp, d.Label) {
				t.Errorf("date picker and timestamp disagree at %d", i)
			}
			day++
		}
		if !m.First && (i == 0 || a.Messages[i-1].From != m.From || a.Messages[i-1].Last) {
			t.Errorf("broken sender grouping at %d", i)
		}
	}
	if day != len(a.Days) {
		t.Errorf("found %d dates, expected %d", day, len(a.Days))
	}
}

func TestPhotoAlbum(t *testing.T) {
	a := loadStory(t)
	seen := map[string]bool{}
	for _, m := range a.Photos {
		if seen[m.Img] || m.Alt == "" || m.Img != a.Messages[m.Index].Img || !strings.HasPrefix(m.Img, m.Day+"-") {
			t.Errorf("invalid photo metadata at %d", m.Index)
		}
		seen[m.Img] = true
		b, err := webassets.Photos.ReadFile("photos/" + m.Img)
		if err != nil || len(b) < 12 || string(b[:4]) != "RIFF" || string(b[8:12]) != "WEBP" {
			t.Errorf("missing or invalid photo %s", m.Img)
		}
	}
	files, err := fs.ReadDir(webassets.Photos, "photos")
	if err != nil || len(files) != len(seen) {
		t.Fatalf("embedded photos do not match the album: %v", err)
	}
}

func TestDraftsQuoteTheirOriginalThreads(t *testing.T) {
	a := loadStory(t)
	if len(Drafts) != 10 {
		t.Fatalf("got %d drafts", len(Drafts))
	}
	for i, draft := range Drafts {
		edit, err := time.Parse("2006/01/02 15:04", draft.At)
		if err != nil || edit.Format("0102") != draft.ID || (i > 0 && draft.At >= Drafts[i-1].At) {
			t.Fatalf("draft timestamp or order: %s", draft.At)
		}
		quotes := draft.Quotes
		if len(quotes) == 0 {
			quotes = []string{draft.Context}
		}
		pos := 0
		for _, m := range a.Messages {
			if m.Day != draft.ID || m.Text == "" || m.At > edit.Format("2006-01-02 15:04") || m.Text != quotes[pos] {
				continue
			}
			if pos == 0 && a.DraftAnchor(draft) != fmt.Sprintf("m-%d", m.Index) {
				t.Errorf("wrong link on draft %s", draft.ID)
			}
			pos++
			if pos == len(quotes) {
				break
			}
		}
		if pos != len(quotes) {
			t.Errorf("draft %s has no matching source for quote %d", draft.ID, pos+1)
		}
	}
}

func TestLogMatches(t *testing.T) {
	a := loadStory(t)
	linked := 0
	for i, event := range Log {
		if _, err := time.Parse("2006-01-02 15:04", event.At); err != nil || (i > 0 && event.At <= Log[i-1].At) {
			t.Fatalf("invalid log time or order: %s", event.At)
		}
		n := a.Match(event.At)
		if strings.HasPrefix(event.At, "2023-11-26") {
			if n != -1 {
				t.Error("November 26 is outside the phone backup")
			}
			continue
		}
		if n < 0 || a.Messages[n].Date() != event.At[:10] {
			t.Errorf("no conversation for %s", event.At)
			continue
		}
		linked++
	}
	if linked != 12 || len(Log) != 14 || strings.Count(LogText(), "\n") != len(Log) {
		t.Errorf("got %d linked logs out of %d", linked, len(Log))
	}
}
