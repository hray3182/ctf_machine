package puzzles

import (
	"context"
	"strings"
	"testing"
	"time"

	"storyctf/internal/story"
)

func TestRevisions(t *testing.T) {
	got, cut, err := replay("ABCDE", "→2 BS DEL END BS")
	if err != nil || got != "AD" || cut != "BCE" {
		t.Fatalf("bad editor replay: %q %q %v", got, cut, err)
	}
	for _, keys := range []string{"BS", "←1", "END DEL", "→7", "paste", "→0"} {
		if _, _, err := replay("123", keys); err == nil {
			t.Errorf("expected error for %q", keys)
		}
	}
	for _, r := range Revisions {
		out, removed, err := replay(r.Before, r.Tape)
		if err != nil || out != r.After || len(removed) != 5 {
			t.Errorf("invalid tape %s: %v", r.ID, err)
		}
	}
}

func TestTestPrint(t *testing.T) {
	spec, err := infer(TestTray, TestPrint)
	if err != nil {
		t.Fatal(err)
	}
	if weave(TestTray, spec) != strings.ReplaceAll(TestPrint, " ", "") {
		t.Fatal("test strip does not reproduce")
	}
	if spec != [3]reel{{1, 3, 1}, {2, 2, -1}, {0, 1, 1}} {
		t.Fatal("the printed example does not match the machine")
	}
	if _, err := infer(TestTray, "impossible"); err == nil {
		t.Fatal("bad test strip accepted")
	}
}

func TestTimeline(t *testing.T) {
	a, err := story.Load()
	if err != nil {
		t.Fatal(err)
	}
	off, err := printerOffset(story.Log)
	if err != nil || off != 17*time.Minute {
		t.Fatalf("wrong clock skew: %s %v", off, err)
	}
	expected := map[string][3]int{"D6": {1, 5, 6}, "B8": {19, 14, 9}, "E5": {30, 5, 11}, "F3": {26, 20, 10}, "A7": {82, 20, 6}, "C2": {22, 58, 8}}
	for _, r := range Receipts {
		data, err := trace(a, story.Log, r, off)
		if err != nil {
			t.Fatal(err)
		}
		if [3]int{data.wait, data.minute, data.cell} != expected[r.Serial] {
			t.Errorf("changed times %s: wait=%d minute=%d cell=%d", r.Serial, data.wait, data.minute, data.cell)
		}
		if r.Serial == "A7" && data.received.Day() == data.reply.Day() {
			t.Fatal("missing midnight crossing")
		}
		seen := map[string]bool{}
		for _, v := range r.Cells() {
			if len(v) != 2 || seen[v] {
				t.Fatal("broken wheel", r.Serial)
			}
			seen[v] = true
		}
	}
}

func TestGameCodes(t *testing.T) {
	a, err := story.Load()
	if err != nil {
		t.Fatal(err)
	}
	b, err := New(a)
	if err != nil {
		t.Fatal(err)
	}
	for i, code := range b.codes {
		if len(code) != []int{10, 18, 12}[i] || len(b.Earned(i)) != i {
			t.Fatal("bad code length or premature reward", i)
		}
		for _, value := range []string{code, "flag{" + strings.ToLower(code) + "}", " FLAG{ " + code + " } "} {
			got, err := b.Validate(context.Background(), value)
			if err != nil || !got.OK || got.Chapter != i+1 {
				t.Fatal("rejected a valid answer", i)
			}
		}
	}
}
