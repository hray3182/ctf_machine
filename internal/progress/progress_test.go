package progress

import (
	"errors"
	"testing"
)

func testKey() []byte { return []byte("0123456789abcdef0123456789abcdef") }

func TestSignVerifyEmpty(t *testing.T) {
	key := testKey()
	blob, err := Empty(key)
	if err != nil {
		t.Fatal(err)
	}
	st, err := Verify(key, blob)
	if err != nil {
		t.Fatal(err)
	}
	if len(st.Events) != 0 {
		t.Fatalf("expected no events, got %d", len(st.Events))
	}
}

func TestAppendUndo(t *testing.T) {
	key := testKey()
	blob, _ := Empty(key)

	blob, err := Append(key, blob, 1)
	if err != nil {
		t.Fatal(err)
	}
	blob, err = Append(key, blob, 2)
	if err != nil {
		t.Fatal(err)
	}
	st, err := Verify(key, blob)
	if err != nil {
		t.Fatal(err)
	}
	if len(st.Events) != 2 || st.Events[0].Chapter != 1 || st.Events[1].Chapter != 2 {
		t.Fatalf("unexpected events: %+v", st.Events)
	}

	// Appending the same chapter is idempotent.
	blob2, err := Append(key, blob, 2)
	if err != nil {
		t.Fatal(err)
	}
	st2, _ := Verify(key, blob2)
	if len(st2.Events) != 2 {
		t.Fatalf("duplicate append changed event count: %d", len(st2.Events))
	}

	blob, err = Undo(key, blob)
	if err != nil {
		t.Fatal(err)
	}
	st, _ = Verify(key, blob)
	if len(st.Events) != 1 || st.Events[0].Chapter != 1 {
		t.Fatalf("undo failed: %+v", st.Events)
	}
}

func TestTamperDetected(t *testing.T) {
	key := testKey()
	blob, _ := Append(key, mustEmpty(t, key), 1)

	// Flip one character of the payload.
	p := []byte(blob.P)
	if p[0] == 'A' {
		p[0] = 'B'
	} else {
		p[0] = 'A'
	}
	tampered := Blob{P: string(p), S: blob.S}

	if _, err := Verify(key, tampered); !errors.Is(err, ErrBadSignature) {
		t.Fatalf("expected ErrBadSignature, got %v", err)
	}
}

func mustEmpty(t *testing.T, key []byte) Blob {
	t.Helper()
	blob, err := Empty(key)
	if err != nil {
		t.Fatal(err)
	}
	return blob
}

func TestRestorationRollback(t *testing.T) {
	key := testKey()
	st := NewState()
	st.Events = []Event{{Chapter: 1}, {Chapter: 2}, {Chapter: 3}}
	st.Preview, st.Restored = true, true
	blob, err := Sign(key, st)
	if err != nil {
		t.Fatal(err)
	}
	for i, want := range []struct {
		chapters int
		archive  bool
	}{{3, true}, {2, true}, {1, false}, {0, false}, {0, false}} {
		blob, err = Undo(key, blob)
		if err != nil {
			t.Fatal(err)
		}
		got, err := Verify(key, blob)
		if err != nil || got.Restored || got.Completed() != want.chapters || got.HasArchive() != want.archive {
			t.Fatalf("undo %d: got %#v, err %v", i+1, got, err)
		}
	}
}

func TestStateInvariantsAndLegacySaves(t *testing.T) {
	key := testKey()
	for _, invalid := range []State{
		{V: 1, Preview: true, Events: []Event{{Chapter: 1}}},
		{V: 1, Restored: true, Events: []Event{{Chapter: 1}, {Chapter: 2}}},
		{V: 1, Events: []Event{{Chapter: 1}, {Chapter: 1}}},
		{V: 1, Events: []Event{{Chapter: 4}}},
	} {
		b, err := Sign(key, invalid)
		if err != nil {
			t.Fatal(err)
		}
		if _, err := Verify(key, b); !errors.Is(err, ErrBadPayload) {
			t.Errorf("unexpected result accepting invalid save: %v", err)
		}
	}
	old := State{V: 1, Events: []Event{{Chapter: 3}, {Chapter: 1}}}
	b, err := Sign(key, old)
	if err != nil {
		t.Fatal(err)
	}
	if st, err := Verify(key, b); err != nil || st.Completed() != 1 || st.HasArchive() {
		t.Fatal("partial legacy save opened chapters out of sequence")
	}
	b, err = Append(key, b, 2)
	if err != nil {
		t.Fatal(err)
	}
	if st, err := Verify(key, b); err != nil || st.Completed() != 3 || !st.HasArchive() {
		t.Fatal("finishing a legacy save should open the archive")
	}
}
