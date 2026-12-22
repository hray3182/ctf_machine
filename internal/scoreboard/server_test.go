package scoreboard

import (
	"bytes"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"path/filepath"
	"strings"
	"testing"
	"time"
)

const (
	testFlag1 = "FLAG{l3ft_th3_k3y_und3r_th3_m4t}"
	testFlag2 = "FLAG{y0u_s41d_y0u_w0uld_ch4ng3_1t}"
	testFlag3 = "FLAG{0nc3_1s_n3v3r_3n0ugh}"
	testFlag4 = "FLAG{h0w_b0r1ng_4nd_5m411}"
)

func TestStoreAndRanking(t *testing.T) {
	dir := t.TempDir()
	dataPath := filepath.Join(dir, "scoreboard.json")
	store, err := NewStore(dataPath)
	if err != nil {
		t.Fatal(err)
	}

	now := time.Date(2026, 12, 21, 14, 0, 0, 0, time.UTC)
	store.now = func() time.Time {
		now = now.Add(time.Second)
		return now
	}

	// Alice solves stage 1 first (First Blood).
	res, err := store.Submit("c110156101", "王小明", testFlag1)
	if err != nil || !res.OK || res.Stage != 1 || res.Rank != 1 || !res.FirstBlood {
		t.Fatalf("unexpected stage 1 result: %+v, err=%v", res, err)
	}

	// Duplicate submit with uppercase ID should not alter rank or duplicate record.
	dup, err := store.Submit("C110156101", "王小明", testFlag1)
	if err != nil || !dup.OK || !dup.Duplicate || dup.Rank != 1 {
		t.Fatalf("unexpected duplicate result: %+v, err=%v", dup, err)
	}

	// Bob solves stage 1 second, and stage 2 first.
	res2, err := store.Submit("C110156102", "林小美", testFlag1)
	if err != nil || !res2.OK || res2.Rank != 2 || res2.FirstBlood {
		t.Fatalf("unexpected bob stage 1 result: %+v, err=%v", res2, err)
	}
	res3, err := store.Submit("C110156102", "林小美", testFlag2)
	if err != nil || !res3.OK || res3.Stage != 2 || res3.Rank != 1 || !res3.FirstBlood {
		t.Fatalf("unexpected bob stage 2 result: %+v, err=%v", res3, err)
	}

	// Verify stage 3 and stage 4 flags match too.
	for _, tc := range []struct {
		flag  string
		stage int
	}{
		{testFlag3, 3},
		{testFlag4, 4},
	} {
		r, err := store.Submit("C110156101", "王小明", tc.flag)
		if err != nil || !r.OK || r.Stage != tc.stage {
			t.Fatalf("flag %s failed: %+v, err=%v", tc.flag, r, err)
		}
	}

	// Wrong flag rejected.
	bad, err := store.Submit("C110156103", "測試", "FLAG{wrong}")
	if err != nil || bad.OK || bad.Error == "" {
		t.Fatalf("wrong flag should fail: %+v, err=%v", bad, err)
	}

	// Reload from disk and verify state persisted accurately.
	reloaded, err := NewStore(dataPath)
	if err != nil {
		t.Fatal(err)
	}
	snap := reloaded.Snapshot()
	if snap.TotalStudents != 2 || snap.TotalSolves != 5 {
		t.Fatalf("unexpected totals after reload: %+v", snap)
	}
	if len(snap.Stages) != 4 {
		t.Fatalf("expected 4 stage boards, got %d", len(snap.Stages))
	}
	if snap.Stages[0].Count != 2 || snap.Stages[0].Entries[0].StudentID != "C110156101" || !snap.Stages[0].Entries[0].FirstBlood {
		t.Fatalf("unexpected stage 1 board: %+v", snap.Stages[0])
	}
	if snap.Stages[1].Count != 1 || snap.Stages[1].Entries[0].StudentID != "C110156102" {
		t.Fatalf("unexpected stage 2 board: %+v", snap.Stages[1])
	}
	// Overall: Alice has 3 solves (1,3,4), Bob has 2 solves (1,2).
	if snap.Overall[0].StudentID != "C110156101" || snap.Overall[0].Count != 3 {
		t.Fatalf("unexpected overall rank 1: %+v", snap.Overall[0])
	}
}

func TestHTTPHandlersAndAdmin(t *testing.T) {
	store, err := NewStore(filepath.Join(t.TempDir(), "scoreboard.json"))
	if err != nil {
		t.Fatal(err)
	}
	srv := NewServer(store, "secret-admin")
	ts := httptest.NewServer(srv.Handler())
	defer ts.Close()

	// Health check.
	resp, err := http.Get(ts.URL + "/healthz")
	if err != nil || resp.StatusCode != 200 {
		t.Fatalf("healthz failed: resp=%v err=%v", resp, err)
	}
	resp.Body.Close()

	// Homepage served.
	resp, err = http.Get(ts.URL + "/")
	if err != nil || resp.StatusCode != 200 {
		t.Fatalf("index failed: resp=%v err=%v", resp, err)
	}
	resp.Body.Close()

	// Submit via API.
	body := `{"student_id":"C110156109","name":"陳大華","flag":"` + testFlag1 + `"}`
	resp, err = http.Post(ts.URL+"/api/submit", "application/json", strings.NewReader(body))
	if err != nil || resp.StatusCode != 200 {
		t.Fatalf("submit failed: resp=%v err=%v", resp, err)
	}
	var out SubmitResult
	if err := json.NewDecoder(resp.Body).Decode(&out); err != nil {
		t.Fatal(err)
	}
	resp.Body.Close()
	if !out.OK || out.Stage != 1 || !out.FirstBlood {
		t.Fatalf("unexpected submit response: %+v", out)
	}

	// Admin export requires key.
	resp, _ = http.Get(ts.URL + "/api/admin/export.csv")
	if resp.StatusCode != http.StatusUnauthorized {
		t.Fatalf("expected 401 without admin key, got %d", resp.StatusCode)
	}
	resp.Body.Close()

	// Admin export with key returns CSV containing full student ID and name.
	req, _ := http.NewRequest("GET", ts.URL+"/api/admin/export.csv", nil)
	req.Header.Set("X-Admin-Key", "secret-admin")
	resp, err = http.DefaultClient.Do(req)
	if err != nil || resp.StatusCode != 200 {
		t.Fatalf("csv export failed: resp=%v err=%v", resp, err)
	}
	var buf bytes.Buffer
	_, _ = buf.ReadFrom(resp.Body)
	resp.Body.Close()
	csvText := buf.String()
	if !strings.Contains(csvText, "C110156109") || !strings.Contains(csvText, "陳大華") {
		t.Fatalf("csv missing student data: %s", csvText)
	}

	// Admin reset clears board.
	req, _ = http.NewRequest("POST", ts.URL+"/api/admin/reset?key=secret-admin", nil)
	resp, err = http.DefaultClient.Do(req)
	if err != nil || resp.StatusCode != 200 {
		t.Fatalf("reset failed: resp=%v err=%v", resp, err)
	}
	resp.Body.Close()
	if got := store.Snapshot().TotalSolves; got != 0 {
		t.Fatalf("expected 0 solves after reset, got %d", got)
	}
}
