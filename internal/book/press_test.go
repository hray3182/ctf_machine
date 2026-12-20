package book

import (
	"archive/zip"
	"bytes"
	"encoding/csv"
	"encoding/json"
	"io"
	"net/http/httptest"
	"reflect"
	"strings"
	"testing"
)

// Replay from the encrypted file only. Never take coordinates from the model.
func restoreJob(t *testing.T, p *packet, order [3]string) string {
	t.Helper()
	read, err := p.derive(order, inContext)
	if err != nil {
		t.Fatal(err)
	}
	sample, err := unseal(p.Sample, read)
	if err != nil || string(sample) != testText {
		t.Fatal("sample mismatch")
	}
	data, err := unseal(p.Queue, read)
	if err != nil {
		t.Fatal(err)
	}
	table, err := csv.NewReader(bytes.NewReader(data)).ReadAll()
	if err != nil {
		t.Fatal(err)
	}
	byID := map[string][]string{}
	for _, r := range table[1:] {
		byID[r[0]] = r
	}
	result := [][]string{table[0]}
	for id := "START"; id != ""; {
		row, ok := byID[id]
		if !ok {
			t.Fatal("broken chain")
		}
		delete(byID, id)
		result = append(result, row)
		id = row[1]
	}
	if len(byID) != 0 {
		t.Fatal("unused points")
	}
	var buf bytes.Buffer
	w := csv.NewWriter(&buf)
	w.UseCRLF = true
	if err = w.WriteAll(result); err != nil {
		t.Fatal(err)
	}
	write, err := p.derive(order, outContext)
	if err != nil {
		t.Fatal(err)
	}
	output, err := seal(buf.Bytes(), write)
	if err != nil {
		t.Fatal(err)
	}
	return output
}

func TestPress(t *testing.T) {
	b := bind(t)
	var prev string
	for i := 0; i < 24; i++ {
		job, err := prepare(b.dates, false)
		if err != nil {
			t.Fatal(err)
		}
		reply := restoreJob(t, job, b.dates)
		if dots, msg := job.verify(b.dates, reply); msg != "" || !reflect.DeepEqual(dots, art) {
			t.Fatal("printer rejected a valid plot", msg)
		}
		if i > 0 {
			if _, msg := job.verify(b.dates, prev); msg == "" {
				t.Fatal("accepted a previous run")
			}
		}
		prev = reply
		fields := strings.Split(reply, ".")
		if len(fields) != 5 || fields[1] != "" || len(fields[2]) != 16 {
			t.Fatal("bad compact JWE")
		}
		corrupted := fields[4]
		if corrupted[0] == 'a' {
			corrupted = "b" + corrupted[1:]
		} else {
			corrupted = "a" + corrupted[1:]
		}
		fields[4] = corrupted
		if _, msg := job.verify(b.dates, strings.Join(fields, ".")); msg == "" {
			t.Fatal("invalid tag accepted")
		}
		key, err := job.derive(b.dates, inContext)
		if err != nil {
			t.Fatal(err)
		}
		data, err := unseal(job.Queue, key)
		if err != nil {
			t.Fatal(err)
		}
		write, err := job.derive(b.dates, outContext)
		if err != nil {
			t.Fatal(err)
		}
		if bytes.Equal(key, write) {
			t.Fatal("context separation failed")
		}
		bad, err := seal(data, write)
		if err != nil {
			t.Fatal(err)
		}
		if _, msg := job.verify(b.dates, bad); msg == "" {
			t.Fatal("unsorted rows accepted")
		}
		if _, msg := job.verify([3]string{b.dates[1], b.dates[0], b.dates[2]}, reply); msg == "" {
			t.Fatal("wrong order accepted")
		}
	}
}

func TestPressKit(t *testing.T) {
	b := bind(t)
	job, err := prepare(b.dates, false)
	if err != nil {
		t.Fatal(err)
	}
	body, err := json.Marshal(Proof{Guess: 1, Dates: b.dates[:], Job: job})
	if err != nil {
		t.Fatal(err)
	}
	h, err := Handler(false)
	if err != nil {
		t.Fatal(err)
	}
	w := httptest.NewRecorder()
	h.ServeHTTP(w, httptest.NewRequest("POST", "/kit", bytes.NewReader(body)))
	zipreader, err := zip.NewReader(bytes.NewReader(w.Body.Bytes()), int64(w.Body.Len()))
	if err != nil {
		t.Fatal(err)
	}
	got := map[string]string{}
	for _, entry := range zipreader.File {
		reader, err := entry.Open()
		if err != nil {
			t.Fatal(err)
		}
		data, err := io.ReadAll(reader)
		reader.Close()
		if err != nil {
			t.Fatal(err)
		}
		got[entry.Name] = string(data)
	}
	if len(got) != 5 || got["queue.jwe"] != job.Queue || got["sample.jwe"] != job.Sample || !strings.Contains(got["job.json"], job.Queue) || got["README.txt"] == "" || got["starter.py"] == "" {
		t.Fatal("incomplete materials")
	}
	// The kit describes the wire format. Inferring the traversal belongs to the player.
	for _, name := range []string{"README.txt", "starter.py"} {
		if strings.Contains(got[name], "START") {
			t.Errorf("%s gives away the starting record", name)
		}
	}
	for _, field := range []string{"id,next,x,y", "HKDF", "SHA-256", "A256GCM", "Base64url"} {
		if !strings.Contains(got["README.txt"], field) {
			t.Errorf("missing %q in file specification", field)
		}
	}
}
