package puzzles

import (
	"fmt"
	"sort"
	"strings"
	"time"

	"storyctf/internal/story"
)

const CalibrationStamp = "09/12 21:44"
const CalibrationText = "21:05 小芸來訪 未處理"

type Receipt struct {
	Serial, Stamp, Wheel string
}

func (r Receipt) Cells() []string { return strings.Fields(r.Wheel) }

// The receipts were found out of order. Timestamps belong to the label
// printer. The conversations and the site use Taiwan wall time.
var Receipts = []Receipt{
	{"F3", "10/17 21:31", "RY K8 4C JT 7A MG U9 WP XH FD 2V N5"},
	{"A7", "11/04 00:15", "VH F5 NR 6T 7P 8J NZ UK X2 MT 3Y SA"},
	{"D6", "08/17 21:49", "82 WT QU G4 KB HC 3W PX TD E6 CA 9J"},
	{"C2", "11/12 22:26", "P9 8T HE W4 5P AX GJ V3 MK 7N FE R2"},
	{"B8", "09/25 19:48", "ZW GX 8U F4 VM 7Q Y3 6F BX D9 RH CT"},
	{"E5", "10/03 20:27", "HT DC BZ J2 4F RW PK XA SN 8V T5 Q7"},
}

func parseWall(raw string) (time.Time, error) {
	return time.Parse("2006-01-02 15:04", raw)
}

func printerOffset(log []story.Entry) (time.Duration, error) {
	stamp, err := time.Parse("01/02 15:04", CalibrationStamp)
	if err != nil {
		return 0, err
	}
	for _, entry := range log {
		if entry.What != CalibrationText {
			continue
		}
		sync, err := time.Parse("01-02 15:04", entry.At[5:])
		if err != nil {
			return 0, err
		}
		return stamp.Sub(sync), nil
	}
	return 0, fmt.Errorf("missing calibration")
}

type lookup struct {
	received, reply    time.Time
	wait, minute, cell int
	text               string
}

func trace(a *story.Archive, log []story.Entry, r Receipt, offset time.Duration) (lookup, error) {
	var data lookup
	t, err := time.Parse("2006/01/02 15:04", "2023/"+r.Stamp)
	if err != nil {
		return data, err
	}
	data.received = t.Add(-offset)
	at := data.received.Format("2006-01-02 15:04")
	index := -1
	for i, m := range a.Messages {
		if m.At == at && m.From == "her" && m.Text != "" {
			if index >= 0 {
				return data, fmt.Errorf("multiple incoming texts for %s", r.Serial)
			}
			index = i
		}
	}
	if index < 0 {
		return data, fmt.Errorf("no incoming text for %s", r.Serial)
	}
	for _, m := range a.Messages[index+1:] {
		if m.From == "me" && m.Text != "" {
			data.reply, err = parseWall(m.At)
			if err != nil {
				return data, err
			}
			break
		}
	}
	if data.reply.IsZero() {
		return data, fmt.Errorf("missing reply for %s", r.Serial)
	}
	data.wait = int(data.reply.Sub(data.received) / time.Minute)
	hits := 0
	for _, entry := range log {
		if entry.Type != "deploy" || entry.At[:10] != data.reply.Format("2006-01-02") {
			continue
		}
		d, err := parseWall(entry.At)
		if err != nil {
			return data, err
		}
		data.minute = d.Minute()
		hits++
	}
	if hits != 1 || len(r.Cells()) != 12 {
		return data, fmt.Errorf("ambiguous deployment or dial for %s", r.Serial)
	}
	data.cell = (data.minute + data.wait) % 12
	data.text = r.Cells()[data.cell]
	return data, nil
}

func thirdCode(a *story.Archive) (string, error) {
	offset, err := printerOffset(story.Log)
	if err != nil {
		return "", err
	}
	var ordered []lookup
	for _, r := range Receipts {
		item, err := trace(a, story.Log, r, offset)
		if err != nil {
			return "", err
		}
		ordered = append(ordered, item)
	}
	sort.Slice(ordered, func(i, j int) bool { return ordered[i].received.Before(ordered[j].received) })
	var answer strings.Builder
	for _, item := range ordered {
		answer.WriteString(item.text)
	}
	return answer.String(), nil
}
