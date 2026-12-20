package app

import (
	"crypto/md5"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"io/fs"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"strings"
	"time"

	"storyctf/internal/puzzles"
	"storyctf/internal/story"
	"storyctf/internal/verify"
	"storyctf/internal/webassets"
)

// Config is everything main needs to hand to the app.
type Config struct {
	DataDir        string
	BaseURL        string
	Version        string
	ProgressSecret string
	Validator      verify.Validator
	Dev            bool
	Challenge      bool
}

// App owns the template set, the sandbox and the signing keys.
type App struct {
	cfg     Config
	dataDir string
	sandbox string
	key     []byte
	session []byte
	cookie  string
	tmpl    *templates
	archive *story.Archive
	book    *puzzles.Book
}

// New prepares the selected edition's data and templates. Only the classic
// edition needs a simulated WordPress file tree.
func New(cfg Config) (*App, error) {
	if cfg.DataDir == "" {
		return nil, fmt.Errorf("data dir is required")
	}
	if cfg.Validator == nil && !cfg.Challenge {
		return nil, fmt.Errorf("validator is required")
	}
	if err := os.MkdirAll(cfg.DataDir, 0o700); err != nil {
		return nil, err
	}

	if cfg.Challenge {
		cfg.ProgressSecret += ":press-v1"
	}
	pk := sha256.Sum256([]byte(cfg.ProgressSecret + ":progress"))
	sk := sha256.Sum256([]byte(cfg.ProgressSecret + ":session"))

	archive, err := story.Load()
	if err != nil {
		return nil, err
	}
	a := &App{
		archive: archive,
		cfg:     cfg,
		dataDir: cfg.DataDir,
		sandbox: filepath.Join(cfg.DataDir, "sandbox"),
		key:     pk[:],
		session: sk[:],
		cookie:  "wordpress_logged_in_" + md5hex(cfg.BaseURL),
	}
	if cfg.Challenge {
		a.book, err = puzzles.New(archive)
		if err != nil {
			return nil, err
		}
		a.cfg.Validator = a.book
		a.cookie += "_press"
	} else if err := a.seed(); err != nil {
		return nil, err
	}
	a.tmpl, err = newTemplates(cfg.Challenge, false)
	if err != nil {
		return nil, err
	}
	return a, nil
}

// Handler wires all routes. The front end never knows which validator is used.
func (a *App) Handler() http.Handler {
	mux := http.NewServeMux()

	sub, err := fs.Sub(webassets.FS, "assets")
	if err != nil {
		panic(err)
	}
	if a.cfg.Dev {
		sub = os.DirFS("internal/webassets/assets")
	}
	mux.Handle("/assets/", http.StripPrefix("/assets/", http.FileServer(http.FS(sub))))

	// Case-file portal.
	mux.HandleFunc("GET /{$}", a.handlePortal)
	mux.HandleFunc("GET /photos/{name}", a.handlePhoto)
	mux.HandleFunc("GET /restore", a.handleRestore)
	mux.HandleFunc("GET /ending", a.handleEnding)
	mux.HandleFunc("GET /site/{$}", a.handleSite)
	mux.HandleFunc("GET /site/post/{slug}", a.handlePost)
	if a.book != nil {
		a.mountChallenge(mux)
	} else {
		a.mountClassic(mux)
	}
	a.mountProgress(mux)
	mux.HandleFunc("GET /healthz", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "text/plain; charset=utf-8")
		_, _ = w.Write([]byte("ok\n"))
	})
	mux.HandleFunc("/", a.handleNotFound)
	return a.middleware(mux)
}

func (a *App) mountClassic(mux *http.ServeMux) {
	// WordPress login / logout.
	mux.HandleFunc("GET /wp-login.php", a.handleLogin)
	mux.HandleFunc("POST /wp-login.php", a.handleLoginPost)
	mux.HandleFunc("GET /wp-logout.php", a.handleLogout)

	// wp-admin.
	mux.HandleFunc("GET /wp-admin/{$}", a.requireAdmin(a.handleDashboard))
	mux.HandleFunc("GET /wp-admin/edit.php", a.requireAdmin(a.handleDrafts))
	mux.HandleFunc("GET /wp-admin/plugins.php", a.requireAdmin(a.handlePlugins))
	mux.HandleFunc("GET /wp-admin/options-general.php", a.requireAdmin(a.handlePluginPage))
	mux.HandleFunc("GET /wp-admin/upload.php", a.requireAdmin(a.handleUploads))

	// The intentionally vulnerable plugin endpoint.
	mux.HandleFunc("GET /wp-content/plugins/corner-backup/download.php", a.requireAdmin(a.handleBackupDownload))

	// Public WordPress-ish surface.
	mux.HandleFunc("GET /readme.html", a.handleReadme)
	mux.HandleFunc("GET /robots.txt", a.handleRobots)
	mux.HandleFunc("GET /wp-json/{$}", a.handleRESTIndex)
	mux.HandleFunc("GET /wp-json/wp/v2/users", a.handleAPIUsers)
	mux.HandleFunc("GET /wp-json/wp/v2/posts", a.handleAPIPosts)
	mux.HandleFunc("GET /xmlrpc.php", a.handleXMLRPC)
	mux.HandleFunc("POST /xmlrpc.php", a.handleXMLRPC)

	// Restore controller.
	mux.HandleFunc("GET /internal", a.handleInternal)
	mux.HandleFunc("POST /internal", a.handleInternalPost)
	mux.HandleFunc("POST /api/internal/deploy", a.handleDeployAPI)
}

func (a *App) mountProgress(mux *http.ServeMux) {
	// Progress + flag validation.
	mux.HandleFunc("POST /api/flag", a.handleFlag)
	mux.HandleFunc("POST /api/progress/import", a.handleProgressImport)
	mux.HandleFunc("POST /api/progress/undo", a.handleProgressUndo)
	mux.HandleFunc("POST /api/progress/reset", a.handleProgressReset)
	mux.HandleFunc("POST /api/progress/restore", a.handlePublish)
}

func (a *App) middleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("Referrer-Policy", "no-referrer")
		w.Header().Set("X-Frame-Options", "DENY")
		w.Header().Set("Content-Security-Policy",
			"default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self'; img-src 'self' data:; base-uri 'none'; form-action 'self'")
		if a.cfg.Dev || !strings.HasPrefix(r.URL.Path, "/assets/") {
			w.Header().Set("Cache-Control", "no-store")
		}

		start := time.Now()
		rec := &statusRecorder{ResponseWriter: w, status: http.StatusOK}
		defer func() {
			if v := recover(); v != nil {
				log.Printf("panic: %v", v)
				http.Error(rec, "internal error", http.StatusInternalServerError)
			}
			log.Printf("%s %s -> %d (%s)", r.Method, r.URL.Path, rec.status, time.Since(start).Round(time.Millisecond))
		}()
		next.ServeHTTP(rec, r)
	})
}

type statusRecorder struct {
	http.ResponseWriter
	status int
}

func (s *statusRecorder) WriteHeader(code int) {
	s.status = code
	s.ResponseWriter.WriteHeader(code)
}

func md5hex(s string) string {
	sum := md5.Sum([]byte(s))
	return hex.EncodeToString(sum[:])
}
