package puzzles

import (
	"fmt"
	"strings"
	"time"

	"storyctf/internal/story"
)

// Each tray contains three cyclic six-position strips.
type Batch struct {
	ID, Date string
	Strips   [3]string
}

var TestTray = Batch{"TEST", "校機用紙帶", [3]string{"ABCDEF", "123456", "UVWXYZ"}}

const TestPrint = "4WB 5VC 6UD 1ZE 2YF 3XA"

var Batches = []Batch{
	{"P27", "10/18 18:30", [3]string{"E67GRM", "VRBKU3", "N8CF2K"}},
	{"N46", "10/18 19:00", [3]string{"DUC8F3", "A7X4NY", "J2VGM5"}},
	{"K38", "10/25 18:30", [3]string{"BKN4R7", "8Y6WPT", "H7VCQD"}},
	{"M65", "10/25 19:00", [3]string{"6W3JN2", "2ESVHZ", "X9FQ5R"}},
	{"H84", "11/01 18:30", [3]string{"W5JZH8", "G7MB63", "KJYEF9"}},
	{"R23", "11/01 19:00", [3]string{"2STG8U", "F2CAYM", "9N8KXZ"}},
}

type reel struct{ strip, start, step int }

func weave(tray Batch, spec [3]reel) string {
	var out strings.Builder
	for turn := 0; turn < 6; turn++ {
		for _, r := range spec {
			pos := (r.start + r.step*turn + 6) % 6
			out.WriteByte(tray.Strips[r.strip][pos])
		}
	}
	return out.String()
}

// Recover routing from the test print, without maintaining a second answer key.
func infer(tray Batch, print string) ([3]reel, error) {
	var spec [3]reel
	letters := strings.ReplaceAll(print, " ", "")
	if len(letters) != 18 {
		return spec, fmt.Errorf("invalid test print")
	}
	used := map[int]bool{}
	for lane := range spec {
		matches := 0
		for strip, s := range tray.Strips {
			if len(s) != 6 {
				return spec, fmt.Errorf("invalid strip length")
			}
			for start := range s {
				for _, step := range []int{-1, 1} {
					match := true
					for turn := 0; turn < 6; turn++ {
						if letters[turn*3+lane] != s[(start+turn*step+6)%6] {
							match = false
							break
						}
					}
					if match {
						spec[lane] = reel{strip, start, step}
						matches++
					}
				}
			}
		}
		if matches != 1 || used[spec[lane].strip] {
			return spec, fmt.Errorf("ambiguous routing for column %d", lane+1)
		}
		used[spec[lane].strip] = true
	}
	return spec, nil
}

func secondCode() (string, error) {
	spec, err := infer(TestTray, TestPrint)
	if err != nil {
		return "", err
	}
	for _, draft := range story.Drafts {
		if draft.ID != "1018" {
			continue
		}
		d, err := time.Parse("2006/01/02 15:04", draft.At)
		if err != nil {
			return "", err
		}
		want := d.AddDate(0, 0, 7).Format("01/02") + " 18:30"
		for _, b := range Batches {
			if b.Date == want {
				for _, strip := range b.Strips {
					if len(strip) != 6 {
						return "", fmt.Errorf("invalid batch %s", b.ID)
					}
				}
				return weave(b, spec), nil
			}
		}
	}
	return "", fmt.Errorf("missing reminder or follow-up print")
}
