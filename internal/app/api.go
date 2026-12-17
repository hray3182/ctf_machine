package app

import (
	"context"
	"encoding/json"
	"net/http"
	"strings"
	"time"

	"storyctf/internal/progress"
)

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func decodeJSON(w http.ResponseWriter, r *http.Request, dst any) error {
	r.Body = http.MaxBytesReader(w, r.Body, 1<<20)
	dec := json.NewDecoder(r.Body)
	dec.DisallowUnknownFields()
	return dec.Decode(dst)
}

func (a *App) handleFlag(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Flag     string         `json:"flag"`
		Progress *progress.Blob `json:"progress"`
	}
	if err := decodeJSON(w, r, &req); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"ok": false, "reason": "bad_request"})
		return
	}

	flag := strings.TrimSpace(req.Flag)
	if flag == "" {
		writeJSON(w, http.StatusOK, map[string]any{"ok": false, "reason": "empty_flag"})
		return
	}

	var blob progress.Blob
	var current progress.State
	if req.Progress != nil {
		var err error
		if current, err = progress.Verify(a.key, *req.Progress); err != nil {
			writeJSON(w, http.StatusOK, map[string]any{"ok": false, "reason": "bad_progress"})
			return
		}
		blob = *req.Progress
	} else {
		var err error
		current = a.gameState(r)
		blob, err = progress.Sign(a.key, current)
		if err != nil {
			writeJSON(w, http.StatusInternalServerError, map[string]any{"ok": false, "reason": "sign_failed"})
			return
		}
	}

	ctx, cancel := context.WithTimeout(r.Context(), 10*time.Second)
	defer cancel()

	res, err := a.cfg.Validator.Validate(ctx, flag)
	if err != nil {
		writeJSON(w, http.StatusServiceUnavailable, map[string]any{"ok": false, "reason": "validator_unavailable"})
		return
	}
	if !res.OK {
		writeJSON(w, http.StatusOK, map[string]any{"ok": false, "reason": "wrong_flag"})
		return
	}
	if res.Chapter < 1 || res.Chapter > 3 {
		writeJSON(w, http.StatusBadGateway, map[string]any{"ok": false, "reason": "bad_validator_response"})
		return
	}

	if res.Chapter > current.Completed()+1 && !progress.Solved(current)[res.Chapter] {
		writeJSON(w, http.StatusOK, map[string]any{"ok": false, "reason": "previous_chapter", "chapter": current.Completed() + 1})
		return
	}
	newBlob, err := progress.Append(a.key, blob, res.Chapter)
	if err != nil {
		writeJSON(w, http.StatusInternalServerError, map[string]any{"ok": false, "reason": "sign_failed"})
		return
	}
	st, err := progress.Verify(a.key, newBlob)
	if err != nil {
		writeJSON(w, http.StatusInternalServerError, map[string]any{"ok": false, "reason": "sign_failed"})
		return
	}

	a.sendProgress(w, st, res.Chapter)
}

// The browser keeps the portable save in localStorage. A signed copy lets
// server-rendered pages open only the chapters the player has reached.
func (a *App) gameState(r *http.Request) progress.State {
	cookie, err := r.Cookie(a.cookie + "_story")
	if err == nil {
		p, s, _ := strings.Cut(cookie.Value, ".")
		if st, err := progress.Verify(a.key, progress.Blob{P: p, S: s}); err == nil {
			return st
		}
	}
	return progress.NewState()
}

func (a *App) saveProgress(w http.ResponseWriter, st progress.State) (progress.Blob, error) {
	blob, err := progress.Sign(a.key, st)
	if err != nil {
		return progress.Blob{}, err
	}
	http.SetCookie(w, &http.Cookie{
		Name: a.cookie + "_story", Value: blob.P + "." + blob.S, Path: "/",
		HttpOnly: true, SameSite: http.SameSiteLaxMode, MaxAge: 365 * 24 * 3600,
	})
	return blob, nil
}

func (a *App) sendProgress(w http.ResponseWriter, st progress.State, chapter int) {
	blob, err := a.saveProgress(w, st)
	if err != nil {
		writeJSON(w, http.StatusInternalServerError, map[string]any{"ok": false, "reason": "sign_failed"})
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{
		"ok": true, "progress": blob, "state": st, "chapter": chapter, "completed": st.Completed(),
	})
}

func (a *App) handleProgressImport(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Progress progress.Blob `json:"progress"`
	}
	if err := decodeJSON(w, r, &req); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"ok": false, "reason": "bad_request"})
		return
	}
	st, err := progress.Verify(a.key, req.Progress)
	if err != nil {
		writeJSON(w, http.StatusOK, map[string]any{"ok": false, "reason": "bad_progress"})
		return
	}
	a.sendProgress(w, st, 0)
}

func (a *App) handleProgressUndo(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Progress progress.Blob `json:"progress"`
	}
	if err := decodeJSON(w, r, &req); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"ok": false, "reason": "bad_request"})
		return
	}
	blob, err := progress.Undo(a.key, req.Progress)
	if err != nil {
		writeJSON(w, http.StatusOK, map[string]any{"ok": false, "reason": "bad_progress"})
		return
	}
	st, err := progress.Verify(a.key, blob)
	if err != nil {
		writeJSON(w, http.StatusInternalServerError, map[string]any{"ok": false, "reason": "sign_failed"})
		return
	}
	if st.Completed() == 0 {
		a.clearSession(w)
	}
	a.sendProgress(w, st, 0)
}

func (a *App) handleProgressReset(w http.ResponseWriter, _ *http.Request) {
	a.clearSession(w)
	a.sendProgress(w, progress.NewState(), 0)
}

func (a *App) handlePublish(w http.ResponseWriter, r *http.Request) {
	var req struct {
		Progress progress.Blob `json:"progress"`
		Photo    string        `json:"photo"`
	}
	if err := decodeJSON(w, r, &req); err != nil {
		writeJSON(w, http.StatusBadRequest, map[string]any{"ok": false, "reason": "bad_request"})
		return
	}
	st, err := progress.Verify(a.key, req.Progress)
	if err != nil || st.Completed() != 3 {
		writeJSON(w, http.StatusOK, map[string]any{"ok": false, "reason": "incomplete"})
		return
	}
	if req.Photo != "0815-cafe-corner.webp" {
		writeJSON(w, http.StatusOK, map[string]any{"ok": false, "reason": "wrong_photo"})
		return
	}
	st.Restored = true
	a.sendProgress(w, st, 0)
}
