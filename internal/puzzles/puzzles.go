package puzzles

import (
	"context"
	"strings"

	"storyctf/internal/story"
	"storyctf/internal/verify"
)

type Book struct {
	codes [3]string
}

func New(a *story.Archive) (*Book, error) {
	b := new(Book)
	for i, f := range []func() (string, error){firstCode, secondCode, func() (string, error) { return thirdCode(a) }} {
		code, err := f()
		if err != nil {
			return nil, err
		}
		b.codes[i] = code
	}
	return b, nil
}

func (b *Book) Validate(_ context.Context, raw string) (verify.Result, error) {
	value := strings.ToUpper(strings.Join(strings.Fields(raw), ""))
	if strings.HasPrefix(value, "FLAG{") && strings.HasSuffix(value, "}") {
		value = value[5 : len(value)-1]
	}
	for i, answer := range b.codes {
		if value == answer {
			return verify.Result{OK: true, Chapter: i + 1}, nil
		}
	}
	return verify.Result{}, nil
}

// Only completed chapters are shown in the player's log.
func (b *Book) Earned(completed int) []string {
	var flags []string
	for _, code := range b.codes[:completed] {
		flags = append(flags, "FLAG{"+code+"}")
	}
	return flags
}
