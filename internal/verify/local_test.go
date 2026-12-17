package verify

import (
	"context"
	"testing"
)

func TestLocal(t *testing.T) {
	v := NewLocal(map[string]int{"FLAG{one}": 1, "FLAG{two}": 2})

	res, err := v.Validate(context.Background(), "FLAG{two}")
	if err != nil {
		t.Fatal(err)
	}
	if !res.OK || res.Chapter != 2 {
		t.Fatalf("unexpected result: %+v", res)
	}

	res, err = v.Validate(context.Background(), "FLAG{nope}")
	if err != nil {
		t.Fatal(err)
	}
	if res.OK {
		t.Fatalf("expected failure, got %+v", res)
	}
}
