package app

import (
	"context"
	"encoding/json"
	"errors"
	"io"
	"net/http"
	"net/http/cookiejar"
	"net/http/httptest"
	"net/url"
	"strings"
	"testing"

	"storyctf/internal/chapters"
	"storyctf/internal/progress"
	"storyctf/internal/story"
	"storyctf/internal/verify"
)

type playthrough struct {
	t       *testing.T
	app     *App
	handler http.Handler
	jar     *cookiejar.Jar
}

func newGame(t *testing.T, validator verify.Validator) *playthrough {
	t.Helper()
	a, err := New(Config{
		DataDir: t.TempDir(), BaseURL: "http://localhost",
		ProgressSecret: "test-only", Validator: validator,
	})
	if err != nil {
		t.Fatal(err)
	}
	jar, err := cookiejar.New(nil)
	if err != nil {
		t.Fatal(err)
	}
	return &playthrough{t, a, a.Handler(), jar}
}

// The test fixture represents an existing game session.
func (g *playthrough) openDashboard() {
	u, _ := url.Parse(g.app.cfg.BaseURL)
	g.jar.SetCookies(u, []*http.Cookie{{Name: g.app.cookie, Value: g.app.signSession(), Path: "/"}})
}

func (g *playthrough) request(path string, status int, body any) *httptest.ResponseRecorder {
	g.t.Helper()
	var data io.Reader
	var method, contentType string
	switch b := body.(type) {
	case nil:
		method = http.MethodGet
	case url.Values:
		method, contentType = http.MethodPost, "application/x-www-form-urlencoded"
		data = strings.NewReader(b.Encode())
	default:
		raw, err := json.Marshal(body)
		if err != nil {
			g.t.Fatal(err)
		}
		method, contentType = http.MethodPost, "application/json"
		data = strings.NewReader(string(raw))
	}
	r := httptest.NewRequest(method, g.app.cfg.BaseURL+path, data)
	r.Header.Set("Content-Type", contentType)
	for _, cookie := range g.jar.Cookies(r.URL) {
		r.AddCookie(cookie)
	}
	w := httptest.NewRecorder()
	g.handler.ServeHTTP(w, r)
	g.jar.SetCookies(r.URL, w.Result().Cookies())
	if w.Code != status {
		g.t.Fatalf("%s %s: got %d, expected %d", method, path, w.Code, status)
	}
	if strings.HasPrefix(w.Header().Get("Content-Type"), "text/html") && (status == 200 || status == 404) && !strings.HasSuffix(strings.TrimSpace(w.Body.String()), "</html>") {
		g.t.Fatalf("incomplete page: %s", path)
	}
	return w
}

func (g *playthrough) page(path string, want ...string) string {
	g.t.Helper()
	s := g.request(path, http.StatusOK, nil).Body.String()
	for _, expected := range want {
		if !strings.Contains(s, expected) {
			g.t.Fatalf("%s missing %q", path, expected)
		}
	}
	return s
}

type gameResult struct {
	OK        bool
	Reason    string
	Completed int
	State     progress.State
	Progress  progress.Blob
}

func (g *playthrough) action(path string, body any, reason string, completed int) progress.Blob {
	g.t.Helper()
	w := g.request("/api/"+path, http.StatusOK, body)
	var out gameResult
	if err := json.Unmarshal(w.Body.Bytes(), &out); err != nil {
		g.t.Fatal(err)
	}
	if out.OK != (reason == "") || out.Reason != reason || out.Completed != completed {
		g.t.Fatalf("%s: ok=%t, reason=%q, completed=%d", path, out.OK, out.Reason, out.Completed)
	}
	if out.OK {
		st, err := progress.Verify(g.app.key, out.Progress)
		if err != nil || st.Completed() != completed || st.Restored != out.State.Restored {
			g.t.Fatalf("%s: save does not match the state", path)
		}
	}
	return out.Progress
}

func TestPublicPages(t *testing.T) {
	g := newGame(t, verify.NewLocal(chapters.All()))
	g.page("/", `data-completed="0"`, `id="progress"`, `id="chapter3"`)
	site := g.page("/site/", `id="post-search"`)
	if len(posts) != 10 || strings.Count(site, `class="entry"`) != len(posts) {
		t.Fatal("missing published articles")
	}
	seen := map[string]bool{}
	for i, p := range posts {
		if seen[p.Slug] || p.Title == "" || p.Excerpt == "" || i > 0 && posts[i-1].Date < p.Date {
			t.Errorf("incomplete or out-of-order post %s", p.Slug)
		}
		seen[p.Slug] = true
		s := g.page("/site/post/"+p.Slug, p.Title, string(p.Body))
		if strings.Contains(s, `class="draft-text"`) || strings.Contains(s, `class="message-row"`) {
			t.Errorf("private content on %s", p.Slug)
		}
	}
	g.page("/wp-login.php", `id="wp-submit"`)
	g.request("/site/404", 404, nil)
	g.request("/site/post/unavailable", 404, nil)
	for _, path := range []string{"/wp-admin/", "/wp-admin/upload.php", "/wp-admin/plugins.php", "/wp-admin/edit.php", "/wp-admin/options-general.php"} {
		g.request(path, http.StatusFound, nil)
	}
	for _, file := range []string{"app.js", "photos.js", "music.js", "archive.js", "icons.svg", "corner-serif.woff2", "cover.webp", "ending.webp", "style.css", "portal.css", "blog.css", "admin.css", "archive.css"} {
		if g.request("/assets/"+file, 200, nil).Body.Len() == 0 {
			t.Errorf("empty asset: %s", file)
		}
	}
	g.request("/photos/0815-cafe-corner.webp", 200, nil)
	g.request("/photos/1109-keychain.webp", 404, nil)
	g.request("/restore", 303, nil)
	g.request("/ending", 303, nil)
	g.page("/internal", `data-page="internal"`)
}

func TestStoryPlaythrough(t *testing.T) {
	g := newGame(t, verify.NewLocal(chapters.All()))
	g.openDashboard()
	const browser = "/wp-admin/options-general.php?page=corner-backup"
	const snapshot = browser + "&folder=home&item=snapshot"
	g.page("/wp-admin/", `data-num="1"`, story.Drafts[0].Body)
	g.page("/wp-admin/plugins.php", "Corner Backup")
	g.page("/wp-admin/edit.php", `id="draft-0925"`)
	if strings.Contains(g.page(snapshot), `data-num="2"`) {
		t.Fatal("snapshot opened too early")
	}
	g.action("flag", map[string]any{"flag": "  "}, "empty_flag", 0)
	g.action("flag", map[string]any{"flag": "wrong"}, "wrong_flag", 0)
	g.action("flag", map[string]any{"flag": chapters.Flag(2)}, "previous_chapter", 0)
	b1 := g.action("flag", map[string]any{"flag": chapters.Flag(1)}, "", 1)
	dup := g.action("flag", map[string]any{"flag": chapters.Flag(1), "progress": b1}, "", 1)
	if b1 != dup {
		t.Fatal("duplicate validation changed save")
	}
	for id, folder := range folders {
		g.page(browser+"&folder="+id, folder.Name)
		for _, item := range folder.Items {
			if !item.Folder {
				g.page(browser+"&folder="+id+"&item="+item.ID, `id="file-view"`, item.Name)
			}
		}
	}
	g.page(snapshot, `data-num="2"`)
	if strings.Contains(g.page("/wp-admin/upload.php"), "data-photo") {
		t.Fatal("album opened too early")
	}
	b2 := g.action("flag", map[string]any{"flag": chapters.Flag(2), "progress": b1}, "", 2)
	if n := strings.Count(g.page("/wp-admin/upload.php", `id="manifest"`), "data-photo"); n != 17 {
		t.Fatalf("got %d photos", n)
	}
	g.request("/photos/1109-keychain.webp", 200, nil)
	g.page("/internal", `data-page="internal"`, `id="token"`)
	bad := g.request("/internal", 200, url.Values{"token": {"incorrect"}})
	if !strings.Contains(bad.Body.String(), `role="alert"`) {
		t.Fatal("missing error for wrong key")
	}
	g.action("progress/restore", map[string]any{"progress": b2}, "incomplete", 0)
	result := g.request("/internal", 303, url.Values{"token": {chapters.DeployKey()}})
	if result.Header().Get("Location") != "/internal" {
		t.Fatal("expected a clean preview URL")
	}
	for range 2 {
		s := g.page("/internal", `data-page="archive"`, `data-num="3"`, `data-archive="true"`)
		if strings.Count(s, `class="message `) != len(g.app.archive.Messages) {
			t.Fatal("truncated phone archive")
		}
	}
	if strings.Count(g.page("/wp-admin/edit.php"), `href="/internal#m-`) != len(story.Drafts) {
		t.Fatal("missing draft jump links")
	}
	b3 := g.action("flag", map[string]any{"flag": chapters.Flag(3)}, "", 3)
	if n := strings.Count(g.page("/restore"), `name="photo"`); n != 4 {
		t.Fatalf("got %d photo choices", n)
	}
	g.action("progress/restore", map[string]any{"progress": b3, "photo": "0828-cat.webp"}, "wrong_photo", 0)
	g.request("/ending", 303, nil)
	end := g.action("progress/restore", map[string]any{"progress": b3, "photo": "0815-cafe-corner.webp"}, "", 3)
	g.page("/ending", `data-restored="true"`)
	g.page("/", `href="/ending"`)
	back := g.action("progress/undo", map[string]any{"progress": end}, "", 3)
	if back != b3 {
		t.Fatal("undoing publication lost the original save")
	}
	g.request("/ending", 303, nil)
	g.action("progress/reset", map[string]any{}, "", 0)
	g.request("/wp-admin/", 302, nil)
	g.request("/photos/1109-keychain.webp", 404, nil)
	g.page("/internal", `data-archive="false"`)
	g.action("progress/import", map[string]any{"progress": progress.Blob{}}, "bad_progress", 0)
	g.action("progress/import", map[string]any{"progress": end}, "", 3)
	g.page("/ending", `data-restored="true"`)
	g.page("/internal", `data-archive="true"`)
}

type unavailableValidator struct{}

func (unavailableValidator) Validate(context.Context, string) (verify.Result, error) {
	return verify.Result{}, errors.New("offline")
}

func TestValidationFailureKeepsSave(t *testing.T) {
	g := newGame(t, unavailableValidator{})
	b, _ := progress.Empty(g.app.key)
	b, _ = progress.Append(g.app.key, b, 1)
	g.action("progress/import", map[string]any{"progress": b}, "", 1)
	g.request("/api/flag", 503, map[string]any{"flag": "test", "progress": b})
	g.page("/", `data-completed="1"`)
}
