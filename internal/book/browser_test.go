//go:build browser

package book

import (
	"net/http/httptest"
	"os"
	"os/exec"
	"testing"
)

func runBrowser(t *testing.T, script string) {
	t.Helper()
	h, err := Handler(false)
	if err != nil {
		t.Fatal(err)
	}
	site := httptest.NewServer(h)
	defer site.Close()
	out, err := exec.Command("node", "testdata/"+script+".cjs", site.URL).CombinedOutput()
	if err != nil {
		t.Fatalf("%s failed: %v\n%s", script, err, out)
	}
	if len(out) > 0 {
		t.Log(string(out))
	}
}
func TestBookStills(t *testing.T) {
	if os.Getenv("CORNER_STILLS") != "1" {
		t.Skip("run make book-stills to rebuild the accessible fallback")
	}
	runBrowser(t, "stills")
}
func TestBookBrowser(t *testing.T) {
	runBrowser(t, "browser")
}
