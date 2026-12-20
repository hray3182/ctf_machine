package app

import (
	"crypto/subtle"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"storyctf/internal/chapters"
	"storyctf/internal/jail"
	"storyctf/internal/progress"
	"storyctf/internal/story"
)

type pageData struct {
	Trial                        *challengeData
	Title, Version, Page, Save   string
	Completed                    int
	Restored, Admin, HasArchive  bool
	Flag1, Flag2, Flag3, Pass    string
	Error, Redirect              string
	Posts                        []post
	Post                         *post
	Drafts                       []story.Draft
	Archive                      *story.Archive
	Photos                       []story.Message
	Log                          []story.Entry
	FolderID, FileName, FileText string
	Folder                       archiveFolder
}

func (a *App) render(w http.ResponseWriter, r *http.Request, name string, data pageData) {
	a.renderStatus(w, r, http.StatusOK, name, data)
}

func (a *App) renderStatus(w http.ResponseWriter, r *http.Request, status int, name string, data pageData) {
	st := a.gameState(r)
	data.Version = a.cfg.Version
	if a.cfg.Dev {
		data.Version += " · 開發版"
	}
	data.Page = name
	data.Completed = st.Completed()
	data.Restored = st.Restored
	data.HasArchive = st.HasArchive()
	data.Admin = a.isAdmin(r)
	if a.book != nil {
		data.Admin = true
		data.HasArchive = data.Completed >= 2
		data.Trial = challengePage(a.book, name, data.Completed)
		data.Version += " · 推理版"
	}
	if len(st.Events) != 0 {
		if blob, err := progress.Sign(a.key, st); err == nil {
			encoded, _ := json.Marshal(blob)
			data.Save = string(encoded)
		}
	}
	t := a.tmpl
	if a.cfg.Dev {
		live, err := newTemplates(a.cfg.Challenge, true)
		if err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		t = live
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.WriteHeader(status)
	if err := t.execute(w, name, data); err != nil {
		log.Printf("render %s: %v", name, err)
	}
}

func (a *App) handlePortal(w http.ResponseWriter, r *http.Request) {
	a.render(w, r, "portal", pageData{Title: "角落 · How Well Do You Know WordPress?"})
}

func (a *App) handleDashboard(w http.ResponseWriter, r *http.Request) {
	a.render(w, r, "dashboard", pageData{Title: "控制台", Flag1: chapters.Flag(1), Drafts: story.Drafts, Posts: posts})
}

func (a *App) handlePlugins(w http.ResponseWriter, r *http.Request) {
	a.render(w, r, "plugins", pageData{Title: "外掛"})
}

// handleBackupDownload is the vulnerable endpoint. It resolves the user-supplied
// file name with a naive join, so ../../../../wp-config.php.bak works, but the
// sandbox root is still enforced by jail.Resolve.
func (a *App) handleBackupDownload(w http.ResponseWriter, r *http.Request) {
	file := r.URL.Query().Get("file")
	if file == "" {
		file = "welcome.txt"
	}

	base := filepath.Join(a.sandbox, "public", "wp-content", "plugins", "corner-backup")
	p, err := jail.Resolve(a.sandbox, base, file)
	if err != nil {
		http.Error(w, "Forbidden", http.StatusForbidden)
		return
	}

	data, err := os.ReadFile(p)
	if err != nil {
		http.Error(w, "Not found", http.StatusNotFound)
		return
	}

	w.Header().Set("Content-Type", "text/plain; charset=utf-8")
	_, _ = w.Write([]byte(a.substituteSecrets(string(data))))
}

func (a *App) handleSite(w http.ResponseWriter, r *http.Request) {
	a.render(w, r, "site", pageData{Title: "角落", Posts: a.publicPosts()})
}

func (a *App) handlePost(w http.ResponseWriter, r *http.Request) {
	p, ok := a.findPost(r.PathValue("slug"))
	if !ok {
		a.handleNotFound(w, r)
		return
	}
	a.render(w, r, "post", pageData{Title: p.Title, Post: &p})
}

func (a *App) handleReadme(w http.ResponseWriter, _ *http.Request) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	_, _ = w.Write([]byte(`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>WordPress › ReadMe</title></head>
<body style="font-family:sans-serif;max-width:720px;margin:4rem auto;line-height:1.6">
<h1>WordPress</h1>
<p>Version 6.4.2</p>
<p>This is a restored backup of the Corner community site.</p>
<p>Semantic Personal Publishing Platform.</p>
</body></html>`))
}

func (a *App) handleRobots(w http.ResponseWriter, _ *http.Request) {
	w.Header().Set("Content-Type", "text/plain; charset=utf-8")
	_, _ = w.Write([]byte("User-agent: *\nDisallow: /wp-admin/\nAllow: /wp-admin/admin-ajax.php\n"))
}

func (a *App) handleRESTIndex(w http.ResponseWriter, _ *http.Request) {
	writeJSON(w, http.StatusOK, map[string]any{
		"name":           "角落",
		"description":    "阿哲的 WordPress 筆記",
		"url":            "/site/",
		"namespaces":     []string{"wp/v2"},
		"authentication": []string{},
	})
}

func (a *App) handleAPIUsers(w http.ResponseWriter, _ *http.Request) {
	writeJSON(w, http.StatusOK, []map[string]any{
		{"id": 1, "name": "阿哲", "slug": "azhe", "description": "站長"},
		{"id": 2, "name": "admin", "slug": "admin", "description": "管理員"},
	})
}

func (a *App) handleAPIPosts(w http.ResponseWriter, _ *http.Request) {
	out := make([]map[string]any, 0, len(posts))
	for i, p := range posts {
		out = append(out, map[string]any{
			"id":     i + 1,
			"date":   p.Date + "T00:00:00",
			"slug":   p.Slug,
			"status": "publish",
			"title":  map[string]string{"rendered": p.Title},
		})
	}
	writeJSON(w, http.StatusOK, out)
}

func (a *App) handleXMLRPC(w http.ResponseWriter, r *http.Request) {
	if r.Method == http.MethodGet {
		w.Header().Set("Content-Type", "text/plain; charset=utf-8")
		_, _ = w.Write([]byte("XML-RPC server accepts POST requests only.\n"))
		return
	}
	w.Header().Set("Content-Type", "text/xml; charset=utf-8")
	_, _ = w.Write([]byte(`<?xml version="1.0"?>
<methodResponse>
  <params><param><value><array><data>
    <value><string>system.listMethods</string></value>
    <value><string>wp.getUsersBlogs</string></value>
    <value><string>pingback.ping</string></value>
  </data></array></value></param></params>
</methodResponse>`))
}

func (a *App) handleInternal(w http.ResponseWriter, r *http.Request) {
	if a.gameState(r).HasArchive() {
		a.showArchive(w, r)
		return
	}
	a.render(w, r, "internal", pageData{Title: "還原工具"})
}

func (a *App) handleInternalPost(w http.ResponseWriter, r *http.Request) {
	st := a.gameState(r)
	if st.Completed() < 2 {
		a.handleInternal(w, r)
		return
	}
	_ = r.ParseForm()
	if !validDeployKey(strings.TrimSpace(r.FormValue("token"))) {
		a.render(w, r, "internal", pageData{Title: "還原工具", Error: "這組金鑰對不上。請回媒體庫看備份明細。"})
		return
	}
	st.Preview = true
	if _, err := a.saveProgress(w, st); err != nil {
		a.render(w, r, "internal", pageData{Title: "還原工具", Error: "這次沒能儲存進度，請再試一次。"})
		return
	}
	http.Redirect(w, r, "/internal", http.StatusSeeOther)
}

func (a *App) handleDeployAPI(w http.ResponseWriter, r *http.Request) {
	token := deployTokenFromRequest(r)
	if r.Method == http.MethodPost && r.Body != nil {
		var req struct {
			Token string `json:"token"`
		}
		dec := json.NewDecoder(http.MaxBytesReader(w, r.Body, 1<<16))
		if err := dec.Decode(&req); err == nil && req.Token != "" {
			token = strings.TrimSpace(req.Token)
		}
	}
	if !validDeployKey(token) {
		writeJSON(w, http.StatusUnauthorized, map[string]any{"ok": false})
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"ok":      true,
		"chapter": 3,
		"flag":    chapters.Flag(3),
		"log":     story.LogText(),
	})
}

func deployTokenFromRequest(r *http.Request) string {
	if v := r.Header.Get("Authorization"); strings.HasPrefix(v, "Bearer ") {
		return strings.TrimSpace(strings.TrimPrefix(v, "Bearer "))
	}
	if v := r.Header.Get("X-Deploy-Key"); v != "" {
		return strings.TrimSpace(v)
	}
	return strings.TrimSpace(r.URL.Query().Get("token"))
}

func validDeployKey(token string) bool {
	return subtle.ConstantTimeCompare([]byte(token), []byte(chapters.DeployKey())) == 1
}

func (a *App) handleNotFound(w http.ResponseWriter, r *http.Request) {
	a.renderStatus(w, r, http.StatusNotFound, "notfound", pageData{Title: "404"})
}
