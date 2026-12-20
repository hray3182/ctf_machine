// Package puzzles contains the paper and text puzzles of the challenge edition.
// Solutions are computed from the same artifacts that the player can inspect.
package puzzles

import (
	"fmt"
	"strconv"
	"strings"
)

type Revision struct {
	ID, Date, Caption, Slug, Before, After, Tape string
}

var Revisions = []Revision{
	{"R82", "2023/11/12", "首頁窄版重裁", "last-post", "D9R58UEKXMGS6C32", "DR58UKGSC32", "→7 BS →2 DEL HOME →1 DEL END ←3 BS ←3 DEL"},
	{"R71", "2023/10/26", "轉貼的第三張", "relationship-notes", "NJYRB36DESCT9QWX", "NYRB6SCT9WX", "END ←3 DEL ←4 BS ←2 BS HOME →1 DEL →4 DEL"},
	{"R44", "2023/08/28", "找不到網頁", "cat-404", "KXGJ5RHT4PUC9SBZ", "KGJRT4UC9SB", "→4 DEL →5 BS END ←1 DEL HOME →2 BS →3 DEL"},
	{"R31", "2023/08/17", "首頁首次換圖", "about", "6HP4GFQCEU3YD9SZ", "6H4GQCU39SZ", "→9 BS ←3 DEL END ←3 BS ←1 DEL HOME →2 DEL"},
	{"R28", "2023/08/16", "連線說明", "cafe-wifi", "QMV6APX9CDSGKERH", "QV6PX9DGKRH", "END ←6 DEL →3 BS HOME →4 DEL ←2 BS →5 DEL"},
	{"R15", "2023/08/15", "佈景預覽", "welcome", "N6XKY4R79GS8QFPH", "N6Y4R9G8QPH", "→4 BS END ←3 DEL ←6 DEL →3 BS HOME →2 DEL"},
}

func (r Revision) Keys() []string { return strings.Fields(r.Tape) }

// The cursor lives in the gaps between characters. BS travels left; DEL stays.
func replay(before, tape string) (string, string, error) {
	line := []rune(before)
	cursor := 0
	var cut strings.Builder
	for _, key := range strings.Fields(tape) {
		switch key {
		case "HOME":
			cursor = 0
		case "END":
			cursor = len(line)
		case "BS", "DEL":
			if key == "BS" {
				cursor--
			}
			if cursor < 0 || cursor >= len(line) {
				return "", "", fmt.Errorf("invalid erase: %s", key)
			}
			cut.WriteRune(line[cursor])
			line = append(line[:cursor], line[cursor+1:]...)
		default:
			op, amount := []rune(key)[0], string([]rune(key)[1:])
			count, err := strconv.Atoi(amount)
			if err != nil || count < 1 || (op != '←' && op != '→') {
				return "", "", fmt.Errorf("invalid cursor key %q", key)
			}
			if op == '←' {
				count = -count
			}
			cursor += count
			if cursor < 0 || cursor > len(line) {
				return "", "", fmt.Errorf("cursor out of bounds: %q", key)
			}
		}
	}
	return string(line), cut.String(), nil
}

func firstCode() (string, error) {
	removed := map[string]string{}
	for _, r := range Revisions {
		after, cut, err := replay(r.Before, r.Tape)
		if err != nil || after != r.After || len(cut) != 5 {
			return "", fmt.Errorf("inconsistent revision %s", r.ID)
		}
		removed[r.Slug] = cut
	}
	return removed["about"] + removed["cat-404"], nil
}
