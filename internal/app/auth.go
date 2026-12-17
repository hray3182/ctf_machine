package app

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"net/http"
	"net/url"
	"strconv"
	"strings"
	"time"
)

func (a *App) signSession() string {
	exp := time.Now().Add(8 * time.Hour).Unix()
	payload := "admin|" + strconv.FormatInt(exp, 10)

	mac := hmac.New(sha256.New, a.session)
	mac.Write([]byte(payload))

	return base64.RawURLEncoding.EncodeToString([]byte(payload)) + "." + hex.EncodeToString(mac.Sum(nil))
}

func (a *App) isAdmin(r *http.Request) bool {
	c, err := r.Cookie(a.cookie)
	if err != nil {
		return false
	}
	parts := strings.SplitN(c.Value, ".", 2)
	if len(parts) != 2 {
		return false
	}
	payload, err := base64.RawURLEncoding.DecodeString(parts[0])
	if err != nil {
		return false
	}
	fields := strings.Split(string(payload), "|")
	if len(fields) != 2 || fields[0] != "admin" {
		return false
	}
	exp, err := strconv.ParseInt(fields[1], 10, 64)
	if err != nil || time.Now().Unix() > exp {
		return false
	}

	mac := hmac.New(sha256.New, a.session)
	mac.Write(payload)
	want := mac.Sum(nil)
	got, err := hex.DecodeString(parts[1])
	return err == nil && hmac.Equal(want, got)
}

func (a *App) requireAdmin(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		if !a.isAdmin(r) {
			http.Redirect(w, r, "/wp-login.php?redirect_to="+url.QueryEscape(r.URL.RequestURI()), http.StatusFound)
			return
		}
		next(w, r)
	}
}

func (a *App) handleLogin(w http.ResponseWriter, r *http.Request) {
	redirect := safeRedirect(r.URL.Query().Get("redirect_to"))
	if a.isAdmin(r) {
		if redirect == "" {
			redirect = "/wp-admin/"
		}
		http.Redirect(w, r, redirect, http.StatusFound)
		return
	}
	a.render(w, r, "login", pageData{Title: "登入", Redirect: redirect})
}

func (a *App) handleLoginPost(w http.ResponseWriter, r *http.Request) {
	_ = r.ParseForm()
	user := strings.TrimSpace(r.FormValue("log"))
	pass := r.FormValue("pwd")
	redirect := safeRedirect(r.FormValue("redirect_to"))

	if user != "admin" || pass != "admin" {
		a.render(w, r, "login", pageData{
			Title:    "登入",
			Error:    "帳號或密碼不對。請用「角落」裡的資料登入。",
			Redirect: redirect,
		})
		return
	}

	http.SetCookie(w, &http.Cookie{
		Name:     a.cookie,
		Value:    a.signSession(),
		Path:     "/",
		HttpOnly: true,
		SameSite: http.SameSiteLaxMode,
		MaxAge:   8 * 3600,
	})
	http.SetCookie(w, &http.Cookie{
		Name:  "wordpress_test_cookie",
		Value: "WP%20Cookie%20check",
		Path:  "/",
	})
	if redirect == "" {
		redirect = "/wp-admin/"
	}
	http.Redirect(w, r, redirect, http.StatusFound)
}

// safeRedirect only allows local absolute paths, avoiding an open redirect.
func safeRedirect(v string) string {
	if v == "" || !strings.HasPrefix(v, "/") || strings.HasPrefix(v, "//") {
		return ""
	}
	if strings.ContainsAny(v, "\\\r\n") {
		return ""
	}
	u, err := url.Parse(v)
	if err != nil || u.IsAbs() || u.Host != "" || strings.HasPrefix(u.Path, "//") {
		return ""
	}
	// url.Parse decodes %0d/%0a into the path, so this also catches encoded CRLF.
	if strings.ContainsAny(u.Path, "\r\n\x00") {
		return ""
	}
	return v
}

func (a *App) clearSession(w http.ResponseWriter) {
	http.SetCookie(w, &http.Cookie{
		Name:     a.cookie,
		Value:    "",
		Path:     "/",
		MaxAge:   -1,
		HttpOnly: true,
		SameSite: http.SameSiteLaxMode,
	})
}

func (a *App) handleLogout(w http.ResponseWriter, r *http.Request) {
	a.clearSession(w)
	http.Redirect(w, r, "/wp-login.php", http.StatusFound)
}
