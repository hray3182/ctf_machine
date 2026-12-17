// Package progress implements a small, signed, client-stored progress blob.
//
// The browser keeps the blob in localStorage; the Go process is the only thing
// that can sign it. A player can inspect it (base64 + hex) but editing the
// events invalidates the HMAC.
package progress

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"encoding/json"
	"errors"
	"strings"
	"time"
)

var (
	ErrBadSignature = errors.New("bad progress signature")
	ErrBadPayload   = errors.New("bad progress payload")
)

// Event is one solved chapter.
type Event struct {
	Chapter int       `json:"c"`
	At      time.Time `json:"t"`
}

// State is the readable part of the blob.
type State struct {
	V        int     `json:"v"`
	Events   []Event `json:"events"`
	Preview  bool    `json:"preview,omitempty"`
	Restored bool    `json:"restored,omitempty"`
}

// Blob is what localStorage holds.
type Blob struct {
	P string `json:"p"` // base64url(JSON state)
	S string `json:"s"` // hmac-sha256:<hex>
}

func NewState() State {
	return State{V: 1, Events: []Event{}}
}

// Sign serialises and signs a state.
func Sign(key []byte, st State) (Blob, error) {
	raw, err := json.Marshal(st)
	if err != nil {
		return Blob{}, err
	}
	enc := base64.RawURLEncoding.EncodeToString(raw)

	mac := hmac.New(sha256.New, key)
	mac.Write([]byte(enc))

	return Blob{
		P: enc,
		S: "hmac-sha256:" + hex.EncodeToString(mac.Sum(nil)),
	}, nil
}

// Verify checks the signature first, then decodes the state.
func Verify(key []byte, b Blob) (State, error) {
	mac := hmac.New(sha256.New, key)
	mac.Write([]byte(b.P))
	want := mac.Sum(nil)

	got, err := hex.DecodeString(strings.TrimPrefix(b.S, "hmac-sha256:"))
	if err != nil || !hmac.Equal(want, got) {
		return State{}, ErrBadSignature
	}

	raw, err := base64.RawURLEncoding.DecodeString(b.P)
	if err != nil {
		return State{}, ErrBadPayload
	}
	var st State
	if err := json.Unmarshal(raw, &st); err != nil {
		return State{}, ErrBadPayload
	}
	if st.V != 1 {
		return State{}, ErrBadPayload
	}
	if st.Events == nil {
		st.Events = []Event{}
	}
	seen := map[int]bool{}
	for _, e := range st.Events {
		if e.Chapter < 1 || e.Chapter > 3 || seen[e.Chapter] {
			return State{}, ErrBadPayload
		}
		seen[e.Chapter] = true
	}
	if (st.Preview && st.Completed() < 2) || (st.Restored && st.Completed() != 3) {
		return State{}, ErrBadPayload
	}
	return st, nil
}

// Empty returns a signed empty progress blob.
func Empty(key []byte) (Blob, error) { return Sign(key, NewState()) }

// Append adds a chapter if it is not already present.
func Append(key []byte, b Blob, chapter int) (Blob, error) {
	if chapter < 1 || chapter > 3 {
		return Blob{}, ErrBadPayload
	}
	st, err := Verify(key, b)
	if err != nil {
		return Blob{}, err
	}
	for _, e := range st.Events {
		if e.Chapter == chapter {
			return Sign(key, st)
		}
	}
	st.Events = append(st.Events, Event{Chapter: chapter, At: time.Now().UTC()})
	return Sign(key, st)
}

// Completed returns the contiguous chapters. Earlier saves might have been
// solved out of order, so counting events alone would reveal later chapters.
func (st State) Completed() int {
	solved := Solved(st)
	n := 0
	for n < 3 && solved[n+1] {
		n++
	}
	return n
}

// HasArchive also accepts finished saves from before the preview was recorded.
func (st State) HasArchive() bool {
	return st.Preview || st.Completed() == 3
}

// Undo rolls back publication first, then the most recent chapter.
func Undo(key []byte, b Blob) (Blob, error) {
	st, err := Verify(key, b)
	if err != nil {
		return Blob{}, err
	}
	if st.Restored {
		st.Restored = false
	} else if len(st.Events) > 0 {
		st.Events = st.Events[:len(st.Events)-1]
		if st.Completed() < 2 {
			st.Preview = false
		}
	}
	return Sign(key, st)
}

// Solved returns the set of solved chapters.
func Solved(st State) map[int]bool {
	out := make(map[int]bool, len(st.Events))
	for _, e := range st.Events {
		out[e.Chapter] = true
	}
	return out
}
