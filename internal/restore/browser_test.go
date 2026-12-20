//go:build browser

package restore

import (
	"net/http/httptest"
	"os"
	"os/exec"
	"testing"
)

func runBrowser(t *testing.T, script string, sizes ...string) {
	t.Helper()
	h, err := Handler(false)
	if err != nil {
		t.Fatal(err)
	}
	server := httptest.NewServer(h)
	defer server.Close()
	args := append([]string{"testdata/" + script + ".cjs", server.URL}, sizes...)
	cmd := exec.Command("node", args...)
	if out, err := cmd.CombinedOutput(); err != nil {
		t.Fatalf("%s: %v\n%s", script, err, out)
	} else {
		t.Logf("%s", out)
	}
}

func TestChapterBrowser(t *testing.T) {
	runBrowser(t, "browser", "1440x900", "390x844", "844x390", "320x568")
}
func TestChapterTouch(t *testing.T) {
	runBrowser(t, "explore")
}
func TestChapterWebGL(t *testing.T) {
	if os.Getenv("CORNER_3D") != "1" {
		t.Skip("run make test-play-3d to render the 3D desk")
	}
	t.Setenv("CORNER_GL", "1")
	runBrowser(t, "browser", "1366x768", "375x812")
	runBrowser(t, "explore")
}
func TestChapterStills(t *testing.T) {
	if os.Getenv("CORNER_STILLS") != "1" {
		t.Skip("run make play-stills to refresh fixed views")
	}
	runBrowser(t, "stills")
}
