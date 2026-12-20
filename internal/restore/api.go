package restore

import (
	"encoding/json"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
)

func (p *player) apiState(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	p.w.mu.Lock()
	v := p.w.snapshot(p.session(w, r))
	p.w.mu.Unlock()
	jsonEncode(w, v)
}

func (p *player) apiReset(w http.ResponseWriter, r *http.Request) {
	p.w.reset()
	http.SetCookie(w, &http.Cookie{Name: "wordpress_logged_in_corner", Value: "", Path: "/", MaxAge: -1})
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	p.w.mu.Lock()
	v := p.w.snapshot("")
	p.w.mu.Unlock()
	jsonEncode(w, v)
}

func (p *player) apiReceipt(w http.ResponseWriter, r *http.Request) {
	if !p.w.restored() {
		writeJSON(w, http.StatusConflict, map[string]string{"error": "網站還沒還原。"})
		return
	}
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	jsonEncode(w, map[string]any{
		"version": 1,
		"flag":    flagRestore,
		"stage":   4,
		"results": []string{flagRecon, flagLogin, flagTraversal, flagRestore},
	})
}

// ---- internal API ----

func bearer(w http.ResponseWriter, r *http.Request) (claims, bool) {
	c, err := parseToken(r.Header.Get("Authorization"))
	if err != nil {
		w.Header().Set("WWW-Authenticate", `Bearer realm="corner-api"`)
		writeJSON(w, http.StatusUnauthorized, map[string]string{
			"error": err.Error(),
		})
		return c, false
	}
	return c, true
}

func (p *player) internalStatus(w http.ResponseWriter, r *http.Request) {
	c, ok := bearer(w, r)
	if !ok {
		return
	}
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	jsonEncode(w, map[string]any{
		"site":         "corner",
		"snapshot":     snapshot,
		"role":         c.Role,
		"restored":     p.w.restored(),
		"viewer_token": viewerToken(),
	})
}

func (p *player) internalRestore(w http.ResponseWriter, r *http.Request) {
	c, ok := bearer(w, r)
	if !ok {
		return
	}
	if c.Role != "deployer" {
		writeJSON(w, http.StatusForbidden, map[string]string{
			"error": "權杖是 " + c.Role + "，套用快照需要 deployer。",
		})
		return
	}
	var req struct {
		Snapshot string `json:"snapshot"`
	}
	r.Body = http.MaxBytesReader(w, r.Body, 8<<10)
	body, _ := io.ReadAll(r.Body)
	if len(body) > 0 {
		if err := json.Unmarshal(body, &req); err != nil {
			writeJSON(w, http.StatusBadRequest, map[string]string{"error": "JSON 格式錯誤。"})
			return
		}
	}
	switch req.Snapshot {
	case "", "2023-11-12", "11-12", "1112":
	case "2023-11-26", "11-26", "1126":
		writeJSON(w, http.StatusUnprocessableEntity, map[string]string{"error": "11 月 26 日的快照缺 wp_options，還原會失敗。"})
		return
	default:
		writeJSON(w, http.StatusUnprocessableEntity, map[string]string{"error": "沒有這個快照。"})
		return
	}
	already := p.w.restored()
	p.w.mu.Lock()
	p.w.advance(4)
	p.w.mu.Unlock()
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	out := map[string]any{"ok": true, "flag": flagRestore, "snapshot": snapshot, "hero": 2, "posts": len(p.w.posts)}
	if already {
		out["note"] = "網站已經在還原狀態。"
	}
	jsonEncode(w, out)
}

// ---- in-game helpers ----

func (p *player) shell(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Cmd string `json:"cmd"`
		Cwd string `json:"cwd"`
	}
	if err := json.NewDecoder(io.LimitReader(r.Body, 4<<10)).Decode(&req); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "格式錯誤。"})
		return
	}
	out, errText, cwd := execShell(p.w.vfs, req.Cwd, req.Cmd)
	jsonEncode(w, map[string]string{"out": out, "error": errText, "cwd": cwd})
}

// The request tool runs a real request against this same handler, so the
// in-game editor and an external curl see identical behaviour.
func (p *player) try(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Method  string            `json:"method"`
		Path    string            `json:"path"`
		Headers map[string]string `json:"headers"`
		Body    string            `json:"body"`
	}
	if err := json.NewDecoder(io.LimitReader(r.Body, 32<<10)).Decode(&req); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]string{"error": "格式錯誤。"})
		return
	}
	if !strings.HasPrefix(req.Path, "/") {
		req.Path = "/" + req.Path
	}
	rr := httptest.NewRequest(strings.ToUpper(req.Method), req.Path, strings.NewReader(req.Body))
	for k, v := range req.Headers {
		rr.Header.Set(k, v)
	}
	if c, err := r.Cookie("wordpress_logged_in_corner"); err == nil {
		rr.AddCookie(c)
	}
	rec := httptest.NewRecorder()
	p.root.ServeHTTP(rec, rr)
	headers := map[string]string{}
	for k := range rec.Header() {
		if k == "Set-Cookie" || k == "Content-Security-Policy" {
			continue
		}
		headers[k] = rec.Header().Get(k)
	}
	result := rec.Result()
	body, _ := io.ReadAll(io.LimitReader(result.Body, 64<<10))
	jsonEncode(w, map[string]any{
		"status":  rec.Code,
		"headers": headers,
		"body":    string(body),
	})
}

func (p *player) starter(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "text/plain; charset=utf-8")
	io.WriteString(w, shellHelp)
}
