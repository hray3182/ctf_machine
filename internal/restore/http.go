package restore

import (
	"embed"
	"encoding/json"
	"html"
	"io"
	"io/fs"
	"net/http"
	"os"
	"path"
	"strings"

	"storyctf/internal/story"
	"storyctf/internal/webassets"
)

//go:embed www
var files embed.FS

func Handler(dev bool) (http.Handler, error) {
	images, err := loadPhotos()
	if err != nil {
		return nil, err
	}
	a, err := story.Load()
	if err != nil {
		return nil, err
	}
	if _, err := readAlbum(a); err != nil {
		return nil, err
	}
	posts, err := articles()
	if err != nil {
		return nil, err
	}
	chat, err := json.Marshal(a.Messages)
	if err != nil {
		return nil, err
	}
	web, err := fs.Sub(files, "www")
	if err != nil {
		return nil, err
	}
	rootFS := web
	if dev {
		rootFS = os.DirFS("internal/restore/www")
		web = rootFS
	}
	p := &player{w: newWorld(images, posts)}
	m := http.NewServeMux()

	m.HandleFunc("GET /{$}", p.home)
	m.HandleFunc("GET /post/{slug}", p.post)
	m.HandleFunc("GET /post/{slug}/{$}", p.post)
	m.HandleFunc("GET /post/cat/{$}", p.cat)
	m.HandleFunc("GET /robots.txt", p.robots)
	m.HandleFunc("GET /sitemap.xml", p.sitemap)
	m.HandleFunc("GET /wp-json/wp/v2/users", p.users)
	m.HandleFunc("GET /wp-json/wp/v2/posts", func(w http.ResponseWriter, r *http.Request) { p.restUsers(w) })
	m.HandleFunc("GET /wp-json/corner/v1/plugins", func(w http.ResponseWriter, r *http.Request) { p.plugins(w) })
	m.HandleFunc("GET /wp-login.php", p.loginPage)
	m.HandleFunc("GET /corner-admin/{$}", func(w http.ResponseWriter, r *http.Request) { nginx404(w) })
	m.HandleFunc("POST /wp-login.php", p.login)
	m.HandleFunc("GET "+hiddenPath, p.hiddenLogin)
	m.HandleFunc("POST "+hiddenPath, p.login)
	for _, name := range []string{"admin.css", "admin.js"} {
		m.HandleFunc("GET /wp-admin/"+name, func(w http.ResponseWriter, r *http.Request) {
			http.ServeFileFS(w, r, rootFS, "wp-admin/"+name)
		})
	}
	m.HandleFunc("GET /wp-admin/{$}", p.admin(p.dashboard))
	m.HandleFunc("GET /wp-admin/index.php", p.admin(p.dashboard))
	m.HandleFunc("GET /wp-admin/posts", p.admin(p.adminPosts))
	m.HandleFunc("GET /wp-admin/media", p.admin(p.adminMedia))
	m.HandleFunc("GET /wp-admin/backup", p.admin(p.adminBackup))
	m.HandleFunc("GET /wp-admin/api", p.admin(p.adminAPI))
	m.HandleFunc("GET /wp-admin/logout", p.logout)
	m.HandleFunc("GET /wp-admin/admin.php", p.admin(p.adminBackup))
	m.HandleFunc("GET /wp-content/plugins/corner-backup/download.php", p.admin(p.download))
	m.HandleFunc("GET /wp-content/plugins/corner-backup/{name}", p.pluginSource)
	m.HandleFunc("GET /wp-content/uploads/2023/08/{name}", p.upload)
	m.HandleFunc("GET /desk/{$}", func(w http.ResponseWriter, r *http.Request) {
		http.ServeFileFS(w, r, rootFS, "index.html")
	})
	m.HandleFunc("GET /browser", p.browse)
	m.HandleFunc("GET /desk", func(w http.ResponseWriter, r *http.Request) {
		http.Redirect(w, r, "/desk/", http.StatusMovedPermanently)
	})
	m.HandleFunc("GET /site/{file...}", func(w http.ResponseWriter, r *http.Request) {
		http.FileServerFS(web).ServeHTTP(w, r)
	})
	m.HandleFunc("GET /archive.json", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json; charset=utf-8")
		w.Write(chat)
	})
	m.HandleFunc("GET /starter.js", p.starter)
	m.HandleFunc("GET /api/state", p.apiState)
	m.HandleFunc("POST /api/reset", p.apiReset)
	m.HandleFunc("GET /api/receipt", p.apiReceipt)
	m.HandleFunc("POST /api/shell", p.shell)
	m.HandleFunc("POST /api/try", p.try)
	m.HandleFunc("GET /api/internal/status", p.internalStatus)
	m.HandleFunc("POST /api/internal/restore", p.internalRestore)
	for _, name := range []string{"corner.svg", "corner-serif.woff2", "cover.webp", "font-license.txt"} {
		m.Handle("GET /assets/"+name, http.FileServerFS(webassets.FS))
	}
	m.Handle("GET /photos/", http.FileServerFS(webassets.Photos))
	m.Handle("GET /", http.FileServerFS(web))

	root := http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		h := w.Header()
		h.Set("Server", "nginx/1.24.0")
		h.Set("X-Content-Type-Options", "nosniff")
		h.Set("Referrer-Policy", "no-referrer")
		h.Set("Cache-Control", "no-store")
		h.Set("X-Frame-Options", "SAMEORIGIN")
		if origin := r.Header.Get("Origin"); origin != "" {
			h.Set("Access-Control-Allow-Origin", origin)
			h.Set("Access-Control-Allow-Credentials", "true")
			h.Set("Access-Control-Allow-Headers", "Authorization, Content-Type")
			h.Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		}
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		switch path.Ext(r.URL.Path) {
		case ".js":
			h.Set("Content-Type", "text/javascript; charset=utf-8")
		case ".css":
			h.Set("Content-Type", "text/css; charset=utf-8")
		case ".woff2":
			h.Set("Content-Type", "font/woff2")
		}
		h.Set("Content-Security-Policy", "default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; frame-src 'self'; frame-ancestors 'self'; object-src 'none'; base-uri 'none'; form-action 'self'")
		m.ServeHTTP(w, r)
	})
	p.root = root
	return root, nil
}

func (p *player) hiddenLogin(w http.ResponseWriter, r *http.Request) {
	p.w.mu.Lock()
	was := p.w.level
	p.w.advance(1)
	p.w.mu.Unlock()
	if p.w.loggedInNow(w, r) {
		http.Redirect(w, r, "/wp-admin/", http.StatusSeeOther)
		return
	}
	if was == 0 {
		w.Header().Set("X-Corner-Stage", "1")
	}
	p.loginForm(w, true, http.StatusOK, "")
}

func (w *world) loggedInNow(rw http.ResponseWriter, r *http.Request) bool {
	c, err := r.Cookie("wordpress_logged_in_corner")
	return err == nil && w.loggedIn(c.Value)
}

func (p *player) loginPage(w http.ResponseWriter, r *http.Request) {
	if p.w.stage() < 1 {
		nginx404(w)
		return
	}
	if p.w.loggedInNow(w, r) {
		http.Redirect(w, r, "/wp-admin/", http.StatusSeeOther)
		return
	}
	p.loginForm(w, false, http.StatusOK, "")
}

func (p *player) admin(h func(http.ResponseWriter, *http.Request)) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if !p.guard(w, r) {
			return
		}
		h(w, r)
	}
}

func (p *player) sitemap(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/xml; charset=utf-8")
	base := "http://" + requestHost(r)
	var b strings.Builder
	b.WriteString(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">`)
	b.WriteString(`<url><loc>` + html.EscapeString(base) + `/</loc></url>`)
	for _, a := range p.w.site().Posts {
		b.WriteString(`<url><loc>` + html.EscapeString(base) + `/post/` + a.Slug + `/</loc></url>`)
	}
	b.WriteString(`</urlset>`)
	io.WriteString(w, b.String())
}
