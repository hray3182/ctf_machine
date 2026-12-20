package book

import (
	"bytes"
	"crypto/sha256"
	"errors"
	"fmt"
	"html/template"
	"math/rand/v2"
	"slices"
	"strings"
)

func (p *packet) validLayout() bool {
	id, err := rawURL.DecodeString(p.Layout)
	return err == nil && len(id) == 16 && len(p.Layout) == 22 && len(p.Reels) == 0
}

func (p *packet) forEdition(web bool) bool {
	if web {
		return p.validLayout()
	}
	return p.Layout == "" && len(p.Reels) == 3
}

// A public layout ID lets an offline save reproduce the same piece of paper
// without a server session. The seed is for reproducible typesetting only.
// Every byte used in this exercise is printed in a <data> element.
func paperStrip(layout, day string) ([16]byte, []int) {
	seed := sha256.Sum256([]byte(layout + "/" + day))
	rng := rand.New(rand.NewChaCha8(seed))
	var strip [16]byte
	for i := range strip {
		strip[i] = byte(rng.Uint32())
	}
	index := rng.Perm(len(strip))
	if slices.IsSorted(index) {
		index[0], index[1] = index[1], index[0]
	}
	return strip, index
}

type proofCell struct {
	Rank, Height int
	Value        byte
	Glyph        string
}
type proofCard struct {
	Date, Stamp, Title, From, Text, To string
	Cells                              []proofCell
}

var sheetTemplate = template.Must(template.ParseFS(files, "kit/proof.html"))

// The words on the proof belong to the archived conversation. Each date
// shows a line on screen, with the other person's reply set in movable type.
func (b *volume) proofSheet(p *packet) ([]byte, error) {
	if !p.validLayout() {
		return nil, errors.New("missing paper layout")
	}
	// Each pair is an adjacent turn in one of the three original threads.
	selection := map[string][2]string{
		"0722": {"焦糖的", "你要吃爆米花嗎"},
		"0729": {"反方向", "那就沒完沒了了"},
		"0913": {"星期三", "第一個週三 ✅"},
	}
	cards := make([]proofCard, 0, len(selection))
	for _, day := range b.archive {
		selected, ok := selection[day.Date]
		if !ok {
			continue
		}
		i := slices.IndexFunc(day.Lines, func(m line) bool { return m.Text == selected[1] })
		if i < 0 || i+1 >= len(day.Lines) {
			return nil, fmt.Errorf("missing proof for %s", day.Date)
		}
		front, back := day.Lines[i], day.Lines[i+1]
		if front.Who == back.Who || back.Text == "" {
			return nil, errors.New("missing reply on proof")
		}
		card := proofCard{
			Date:  "2023-" + day.Date[:2] + "-" + day.Date[2:],
			Stamp: day.Date[:2] + " / " + day.Date[2:], Title: selected[0],
			From: front.Who + "　" + front.Time, Text: front.Text, To: back.Who + "　" + back.Time,
		}
		strip, index := paperStrip(p.Layout, day.Date)
		message := []rune(strings.TrimSpace(back.Text))
		if len(message) > len(strip) {
			return nil, errors.New("reply exceeds the line measure")
		}
		start := (len(strip) - len(message)) / 2
		for _, rank := range index {
			glyph := ""
			if n := rank - start; n >= 0 && n < len(message) {
				glyph = string(message[n])
			}
			card.Cells = append(card.Cells, proofCell{
				Rank: rank, Value: strip[rank], Height: 15 + int(strip[rank])%32, Glyph: glyph,
			})
		}
		cards = append(cards, card)
	}
	if len(cards) != len(selection) {
		return nil, errors.New("incomplete proof")
	}
	var out bytes.Buffer
	err := sheetTemplate.Execute(&out, struct {
		Cards []proofCard
		Job   map[string]any
		ID    string
	}{cards, p.manifest(), p.Layout[:7]})
	return out.Bytes(), err
}
