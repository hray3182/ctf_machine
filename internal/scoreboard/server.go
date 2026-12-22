package scoreboard

import (
	"crypto/subtle"
	"embed"
	"encoding/json"
	"io/fs"
	"net"
	"net/http"
	"strings"
	"sync"
	"time"
)

//go:embed www
var webFiles embed.FS

type rateLimiter struct {
	mu     sync.Mutex
	hits   map[string][]time.Time
	limit  int
	window time.Duration
}

func newRateLimiter(limit int, window time.Duration) *rateLimiter {
	return &rateLimiter{
		hits:   make(map[string][]time.Time),
		limit:  limit,
		window: window,
	}
}

func (rl *rateLimiter) allow(key string) bool {
	rl.mu.Lock()
	defer rl.mu.Unlock()
	now := time.Now()
	cutoff := now.Add(-rl.window)
	prev := rl.hits[key]
	kept := prev[:0]
	for _, t := range prev {
		if t.After(cutoff) {
			kept = append(kept, t)
		}
	}
	if len(kept) >= rl.limit {
		rl.hits[key] = kept
		return false
	}
	rl.hits[key] = append(kept, now)
	return true
}

type Server struct {
	store    *Store
	adminKey string
	limiter  *rateLimiter
}

func NewServer(store *Store, adminKey string) *Server {
	// Limit per (IP + student_id) so a full classroom behind one NAT IP never collides.
	return &Server{
		store:    store,
		adminKey: strings.TrimSpace(adminKey),
		limiter:  newRateLimiter(20, time.Minute),
	}
}

func (srv *Server) Handler() http.Handler {
	sub, err := fs.Sub(webFiles, "www")
	if err != nil {
		panic(err)
	}
	static := http.FileServerFS(sub)

	mux := http.NewServeMux()
	mux.HandleFunc("GET /healthz", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/plain; charset=utf-8")
		w.WriteHeader(http.StatusOK)
		_, _ = w.Write([]byte("ok\n"))
	})
	mux.HandleFunc("GET /api/board", srv.handleBoard)
	mux.HandleFunc("POST /api/submit", srv.handleSubmit)
	mux.HandleFunc("GET /api/admin/export.csv", srv.requireAdmin(srv.handleExportCSV))
	mux.HandleFunc("POST /api/admin/reset", srv.requireAdmin(srv.handleReset))
	mux.Handle("GET /", static)

	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("X-Frame-Options", "DENY")
		w.Header().Set("Referrer-Policy", "no-referrer")
		mux.ServeHTTP(w, r)
	})
}

func writeJSON(w http.ResponseWriter, code int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(code)
	_ = json.NewEncoder(w).Encode(v)
}

func clientIP(r *http.Request) string {
	if xff := r.Header.Get("X-Forwarded-For"); xff != "" {
		if first, _, ok := strings.Cut(xff, ","); ok {
			return strings.TrimSpace(first)
		}
		return strings.TrimSpace(xff)
	}
	if xri := strings.TrimSpace(r.Header.Get("X-Real-IP")); xri != "" {
		return xri
	}
	host, _, err := net.SplitHostPort(r.RemoteAddr)
	if err != nil {
		return r.RemoteAddr
	}
	return host
}

func (srv *Server) handleBoard(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, srv.store.Snapshot())
}

func (srv *Server) handleSubmit(w http.ResponseWriter, r *http.Request) {
	r.Body = http.MaxBytesReader(w, r.Body, 4096)
	var req struct {
		StudentID string `json:"student_id"`
		Name      string `json:"name"`
		Flag      string `json:"flag"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeJSON(w, http.StatusBadRequest, SubmitResult{Error: "請求格式錯誤。"})
		return
	}

	limitKey := clientIP(r) + "|" + normalizeID(req.StudentID)
	if !srv.limiter.allow(limitKey) {
		writeJSON(w, http.StatusTooManyRequests, SubmitResult{Error: "送出太頻繁，請稍等一下再試。"})
		return
	}

	res, err := srv.store.Submit(req.StudentID, req.Name, req.Flag)
	if err != nil {
		writeJSON(w, http.StatusInternalServerError, SubmitResult{Error: "寫入紀錄失敗，請稍後再試。"})
		return
	}
	if !res.OK {
		writeJSON(w, http.StatusBadRequest, res)
		return
	}
	writeJSON(w, http.StatusOK, res)
}

func (srv *Server) requireAdmin(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if srv.adminKey == "" {
			http.Error(w, "admin endpoints disabled (set ADMIN_KEY)", http.StatusForbidden)
			return
		}
		got := strings.TrimSpace(r.Header.Get("X-Admin-Key"))
		if got == "" {
			got = strings.TrimSpace(r.URL.Query().Get("key"))
		}
		if subtle.ConstantTimeCompare([]byte(got), []byte(srv.adminKey)) != 1 {
			http.Error(w, "unauthorized", http.StatusUnauthorized)
			return
		}
		next(w, r)
	}
}

func (srv *Server) handleExportCSV(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "text/csv; charset=utf-8")
	w.Header().Set("Content-Disposition", `attachment; filename="corner-scoreboard.csv"`)
	w.Header().Set("Cache-Control", "no-store")
	if err := srv.store.WriteCSV(w); err != nil {
		http.Error(w, "export failed", http.StatusInternalServerError)
	}
}

func (srv *Server) handleReset(w http.ResponseWriter, r *http.Request) {
	if err := srv.store.Reset(); err != nil {
		writeJSON(w, http.StatusInternalServerError, map[string]any{"ok": false, "error": err.Error()})
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"ok": true})
}
