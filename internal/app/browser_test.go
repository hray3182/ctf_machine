//go:build browser

package app

import (
	"net/http"
	"net/http/httptest"
	"os/exec"
	"testing"

	"storyctf/internal/chapters"
	"storyctf/internal/verify"
)

// Run the real templates and embedded assets on a temporary loopback port.
// Give this fixture an existing game session, separate from player profiles.
func TestBrowser(t *testing.T) {
	g := newGame(t, verify.NewLocal(chapters.All()))
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == "/wp-admin/" {
			c := &http.Cookie{Name: g.app.cookie, Value: g.app.signSession(), Path: "/", HttpOnly: true}
			http.SetCookie(w, c)
			r.AddCookie(c)
		}
		g.handler.ServeHTTP(w, r)
	}))
	defer server.Close()
	cmd := exec.Command("node", "testdata/browser.cjs", server.URL)
	if out, err := cmd.CombinedOutput(); err != nil {
		t.Fatalf("browser check failed: %v\n%s", err, out)
	} else {
		t.Logf("%s", out)
	}
}
