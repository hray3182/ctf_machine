//go:build browser

package app

import (
	"net/http"
	"net/http/httptest"
	"os"
	"os/exec"
	"testing"

	"storyctf/internal/chapters"
	"storyctf/internal/verify"
)

// Render optional, static room views from the local 3-D scene. Never reuse a
// player's browser, game save or data directory for this developer task.
func TestRenderRoom(t *testing.T) {
	if os.Getenv("CORNER_STILLS") != "1" {
		t.Skip("run make stills to update the poster images")
	}
	g := challengeGame(t)
	save := g.action("flag", map[string]string{"flag": g.app.book.Earned(1)[0]}, "", 1)
	server := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		r.AddCookie(&http.Cookie{Name: g.app.cookie + "_story", Value: save.P + "." + save.S, Path: "/"})
		g.handler.ServeHTTP(w, r)
	}))
	defer server.Close()
	if out, err := exec.Command("node", "testdata/stills.cjs", server.URL).CombinedOutput(); err != nil {
		t.Fatalf("room capture failed: %v\n%s", err, out)
	}
}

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

// The challenge starts without a session. The browser solves it entirely
// from the rendered articles, records, test strips and conversation.
func TestBrowserChallenge(t *testing.T) {
	g := challengeGame(t)
	server := httptest.NewServer(g.handler)
	defer server.Close()
	if out, err := exec.Command("node", "testdata/challenge.cjs", server.URL).CombinedOutput(); err != nil {
		t.Fatalf("challenge browser check failed: %v\n%s", err, out)
	} else {
		t.Logf("%s", out)
	}
}
