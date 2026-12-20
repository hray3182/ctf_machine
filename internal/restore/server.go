package restore

import (
	"encoding/json"
	"io"
	"net/http"
)

// player is one request's handle on the shared world.
type player struct {
	w    *world
	root http.Handler
}

func (w *world) stage() int {
	w.mu.Lock()
	defer w.mu.Unlock()
	return w.level
}

func (w *world) restored() bool {
	w.mu.Lock()
	defer w.mu.Unlock()
	return w.level >= 4
}

func (w *world) attemptCount() int {
	w.mu.Lock()
	defer w.mu.Unlock()
	return w.attempts
}

// The defaced page and the restored page deliberately share one URL, so the
// hero flips when the snapshot is applied.
func (w *world) image(name string) []byte {
	w.mu.Lock()
	stage := w.level
	w.mu.Unlock()
	switch name {
	case "corner-640.jpg":
		if stage >= 4 {
			return w.images.last
		}
		return w.images.early
	case "corner-1086.jpg":
		return w.images.wide
	}
	return nil
}

func (p *player) session(w http.ResponseWriter, r *http.Request) string {
	c, err := r.Cookie("wordpress_logged_in_corner")
	if err != nil {
		return ""
	}
	return c.Value
}

func (p *player) guard(w http.ResponseWriter, r *http.Request) bool {
	p.w.mu.Lock()
	ok := p.w.loggedIn(p.session(w, r))
	p.w.mu.Unlock()
	if ok {
		return true
	}
	nginx404(w)
	return false
}

func nginx404(w http.ResponseWriter) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.WriteHeader(http.StatusNotFound)
	io.WriteString(w, `<html>
<head><title>404 Not Found</title></head>
<body>
<center><h1>404 Not Found</h1></center>
<hr><center>nginx</center>
</body>
</html>
`)
}

func jsonEncode(w http.ResponseWriter, v any) error {
	enc := json.NewEncoder(w)
	enc.SetEscapeHTML(false)
	return enc.Encode(v)
}
