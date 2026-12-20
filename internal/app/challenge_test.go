package app

import (
	"net/http/cookiejar"
	"os"
	"strings"
	"testing"

	"storyctf/internal/chapters"
	"storyctf/internal/verify"
)

func challengeGame(t *testing.T) *playthrough {
	t.Helper()
	app, err := New(Config{
		DataDir: t.TempDir(), BaseURL: "http://localhost", ProgressSecret: "test-only", Challenge: true,
	})
	if err != nil {
		t.Fatal(err)
	}
	jar, err := cookiejar.New(nil)
	if err != nil {
		t.Fatal(err)
	}
	return &playthrough{t, app, app.Handler(), jar}
}

func TestChallengePlaythrough(t *testing.T) {
	g := challengeGame(t)
	flags := g.app.book.Earned(3)
	check := func(path string, completed int, want ...string) string {
		t.Helper()
		page := g.page(path, append(want, "data-edition='challenge'")...)
		if strings.Count(page, `id="submit"`) > 1 || strings.Contains(page, "data-verify-flag") {
			t.Fatalf("unexpected legacy or duplicate controls in %s", path)
		}
		for _, f := range flags[completed:] {
			if strings.Contains(page, f[5:len(f)-1]) {
				t.Fatalf("unearned answer on %s", path)
			}
		}
		return page
	}
	check("/", 0, `id="help"`, `id="submit"`, "修訂紀錄", "阿哲的書桌", "六張回條")
	check("/wp-admin/", 0, `id="hints"`, `id="flag-input"`, `class="key-tape"`)
	check("/wp-admin/edit.php", 0, "修 bug 前先設鬧鐘")
	check("/wp-admin/revision.php", 0, `data-download="revisions"`)
	check("/site/", 0, "關於這裡")
	for _, record := range challengePage(g.app.book, "revisions", 0).Revisions {
		check("/site/post/"+record.Slug, 0, "回到修訂紀錄")
	}
	for _, path := range []string{"/room", "/wp-admin/upload.php", "/internal", "/restore", "/ending"} {
		g.request(path, 303, nil)
	}
	if _, err := os.Stat(g.app.sandbox); !os.IsNotExist(err) {
		t.Fatal("challenge should not create a WordPress file tree")
	}
	for _, path := range []string{"/wp-admin/plugins.php", "/wp-json/", "/wp-content/plugins/corner-backup/download.php", "/photos/1109-keychain.webp"} {
		g.request(path, 404, nil)
	}
	for _, name := range []string{"game.js", "game.css", "shell.js", "room.css", "room-scene.js", "stills.css", "desk.jpg", "square.jpg", "portrait.jpg", "three-license.txt"} {
		body := g.request("/trial/"+name, 200, nil).Body.String()
		if body == "" {
			t.Fatalf("empty asset %s", name)
		}
		for _, f := range flags {
			if strings.Contains(body, f[5:len(f)-1]) {
				t.Fatalf("solution embedded in %s", name)
			}
		}
	}
	submit := func(value string, reason string, completed int) {
		t.Helper()
		g.action("flag", map[string]string{"flag": value}, reason, completed)
	}
	submit("wrong", "wrong_flag", 0)
	submit(flags[1], "previous_chapter", 0)
	submit(strings.ToLower(flags[0]), "", 1)
	check("/", 1, flags[0], `id="solved"`)
	check("/room", 1, `id="desk"`, `id="terminal"`, `id="hints"`, `id="command"`, `data-id="TEST"`)
	g.request("/internal", 303, nil)
	g.request("/wp-admin/upload.php", 303, nil)
	submit(flags[2], "previous_chapter", 0)
	submit(flags[0], "", 1)
	submit(flags[1][5:len(flags[1])-1], "", 2)
	check("/", 2, flags[0], flags[1])
	album := check("/wp-admin/upload.php", 2, `href="/internal"`)
	if strings.Contains(album, `id="manifest"`) || strings.Count(album, `class="photo"`) != 17 {
		t.Fatal("incomplete challenge album")
	}
	backup := check("/internal", 2, `class="slip-book"`, `id="hints"`, `data-view="slips"`)
	if strings.Count(backup, `data-cell="`) != 72 || strings.Count(backup, `class="message `) != 978 {
		t.Fatal("incomplete archive")
	}
	g.request("/restore", 303, nil)
	last := g.action("flag", map[string]string{"flag": flags[2]}, "", 3)
	check("/restore", 3, `id="restore-form"`)
	g.action("progress/restore", map[string]any{"progress": last, "photo": "0828-cat.webp"}, "wrong_photo", 0)
	won := g.action("progress/restore", map[string]any{"progress": last, "photo": "0815-cafe-corner.webp"}, "", 3)
	check("/ending", 3, "首頁已還原")
	back := g.action("progress/undo", map[string]any{"progress": won}, "", 3)
	g.request("/ending", 303, nil)
	g.action("progress/undo", map[string]any{"progress": back}, "", 2)
	g.request("/restore", 303, nil)
	g.action("progress/reset", map[string]any{}, "", 0)
	check("/", 0, `data-completed="0"`)
	g.request("/room", 303, nil)
	g.action("progress/import", map[string]any{"progress": won}, "", 3)
	check("/ending", 3, "首頁已還原")
}

func TestSeparateEditions(t *testing.T) {
	g := challengeGame(t)
	old := newGame(t, verify.NewLocal(chapters.All()))
	if old.app.cookie == g.app.cookie {
		t.Fatal("editions share a progress cookie")
	}
	code := g.app.book.Earned(1)[0]
	classic := old.action("flag", map[string]string{"flag": chapters.Flag(1)}, "", 1)
	saved := g.action("flag", map[string]string{"flag": code}, "", 1)
	g.action("flag", map[string]string{"flag": chapters.Flag(1)}, "wrong_flag", 0)
	old.action("flag", map[string]string{"flag": code}, "wrong_flag", 0)
	g.action("progress/import", map[string]any{"progress": classic}, "bad_progress", 0)
	old.action("progress/import", map[string]any{"progress": saved}, "bad_progress", 0)
	old.request("/room", 404, nil)
	old.request("/trial/game.js", 404, nil)
	old.page("/", `data-edition='classic'`, "後台草稿")
}
