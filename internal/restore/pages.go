package restore

import (
	"fmt"
	"html"
	"net/http"
	"net/url"
	"strconv"
	"strings"
)

const siteChrome = `<!doctype html>
<html lang="zh-Hant-TW"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<link rel="stylesheet" href="/site/site.css"><link rel="stylesheet" href="/site/page.css">
<title>%s</title></head><body data-size="wide">`

func (p *player) sitePage(w http.ResponseWriter, title, body string) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Header().Set("X-Corner-Build", "corner@3.0.4")
	if !p.w.restored() {
		w.Header().Set("X-Backup-Plugin", "corner-backup/0.3")
	}
	fmt.Fprintf(w, siteChrome, html.EscapeString(title))
	fmt.Fprint(w, body)
	w.Write([]byte(`<script src="/site/page.js"></script></body></html>`))
}

func (p *player) nav() string {
	links := `<a href="/">首頁</a><a href="/post/about/">關於</a>`
	if p.w.stage() >= 2 {
		links += `<a href="/wp-admin/">後台</a>`
	}
	return `<nav><a class="logo" href="/">角落</a><div>` + links + `</div></nav>`
}

func (p *player) home(w http.ResponseWriter, r *http.Request) {
	s := p.w.site()
	var b strings.Builder
	b.WriteString(`<main id="paper" tabindex="0"><div class="inner">`)
	b.WriteString(p.nav())
	if s.Defaced {
		b.WriteString(`<!-- 暫存區還沒收掉：/corner-admin-2023/ -->` + "\n")
		b.WriteString(`<!-- TODO 把 X-Backup 標頭拿掉 -->` + "\n")
	}
	b.WriteString(`<picture class="cover"><source media="(max-width:600px)" srcset="` + s.Image + `"><img src="` + s.ImageWide + `" alt="咖啡廳靠窗的座位"></picture>`)
	b.WriteString(`<h1 class="tagline">` + html.EscapeString(s.Tagline) + `</h1>`)
	for _, a := range s.Posts {
		if a.Slug == "about" {
			continue
		}
		fmt.Fprintf(&b, `<a class="entry" href="/post/%s/"><span class="by">%s　 /　 %s</span><b>%s</b><span>%s</span></a>`,
			url.PathEscape(a.Slug), strings.ReplaceAll(a.Date, "-", " / "), html.EscapeString(a.Category), html.EscapeString(a.Title), html.EscapeString(a.Excerpt))
	}
	b.WriteString(`<div class="footer">角落　 /　 阿哲</div></div></main>`)
	p.sitePage(w, s.Title, b.String())
}

func (p *player) post(w http.ResponseWriter, r *http.Request) {
	a, ok := p.w.article(r.PathValue("slug"))
	if !ok {
		p.notFound(w)
		return
	}
	var b strings.Builder
	b.WriteString(`<main id="paper" tabindex="0"><div class="inner">`)
	b.WriteString(p.nav())
	fmt.Fprintf(&b, `<article><div class="by">%s　 /　 %s　 /　 阿哲</div><h1>%s</h1>%s<div class="back"><a href="/">← 回首頁</a></div></article>`,
		strings.ReplaceAll(a.Date, "-", " / "), html.EscapeString(a.Category), html.EscapeString(a.Title), a.Body)
	b.WriteString(`<div class="footer">角落　 /　 阿哲</div></div></main>`)
	p.sitePage(w, a.Title+" – 角落", b.String())
}

func (p *player) cat(w http.ResponseWriter, r *http.Request) {
	var b strings.Builder
	b.WriteString(`<main id="paper"><div class="inner">`)
	b.WriteString(p.nav())
	b.WriteString(`<article><h1>404</h1><img class="cat" src="/photos/0828-cat.webp" alt="巷口的橘貓"><p>這隻貓平常都睡在巷口。手一伸就跑掉，所以叫牠 404。</p><div class="back"><a href="/post/cat-404/">← 回到文章</a></div></article></div></main>`)
	p.sitePage(w, "404 – 角落", b.String())
}

func (p *player) notFound(w http.ResponseWriter) {
	w.WriteHeader(http.StatusNotFound)
	p.sitePage(w, "找不到頁面 – 角落", `<main id="paper"><div class="inner"><nav><a class="logo" href="/">角落</a><div><a href="/">首頁</a></div></nav>
<article><h1>404</h1><p>這裡沒有東西。巷口那隻貓倒是還在。</p><div class="back"><a href="/">← 回首頁</a></div></article></div></main>`)
}

func requestHost(r *http.Request) string {
	if r != nil && r.Host != "" {
		return r.Host
	}
	return "127.0.0.1:18791"
}

func (p *player) robots(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "text/plain; charset=utf-8")
	fmt.Fprintf(w, `User-agent: *
Disallow: /wp-admin/
Disallow: /corner-admin/
Disallow: /backups/

Sitemap: http://%s/sitemap.xml
`, requestHost(r))
}

func (p *player) users(w http.ResponseWriter, r *http.Request) {
	type user struct {
		ID          int    `json:"id"`
		Name        string `json:"name"`
		Slug        string `json:"slug"`
		Description string `json:"description"`
		URL         string `json:"url"`
	}
	writeJSON(w, http.StatusOK, []user{{
		ID: 1, Name: "阿哲", Slug: adminUser,
		Description: "寫後端，偶爾弄維運。後台入口換到 /corner-admin-2023/ 之後舊書籤都失效了。",
		URL:         "http://" + requestHost(r),
	}})
}

func (p *player) restUsers(w http.ResponseWriter) {
	posts := p.w.site().Posts
	type out struct {
		ID      int                       `json:"id"`
		Slug    string                    `json:"slug"`
		Title   struct{ Rendered string } `json:"title"`
		Date    string                    `json:"date"`
		Content struct{ Rendered string } `json:"content"`
	}
	list := make([]out, 0, len(posts))
	for i, a := range posts {
		var o out
		o.ID, o.Slug, o.Date = i+1, a.Slug, a.Date+"T00:00:00"
		o.Title.Rendered, o.Content.Rendered = a.Title, a.Body
		list = append(list, o)
	}
	writeJSON(w, http.StatusOK, list)
}

func (p *player) plugins(w http.ResponseWriter) {
	type plugin struct {
		Slug    string `json:"slug"`
		Name    string `json:"name"`
		Version string `json:"version"`
		Active  bool   `json:"active"`
		Admin   string `json:"admin,omitempty"`
	}
	writeJSON(w, http.StatusOK, []plugin{
		{Slug: "corner-backup", Name: "Corner Backup", Version: "0.3", Active: true, Admin: "/wp-admin/backup"},
		{Slug: "akismet", Name: "Akismet Anti-spam", Version: "5.3", Active: true},
	})
}

func writeJSON(w http.ResponseWriter, code int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.WriteHeader(code)
	_ = jsonEncode(w, v)
}

// ---- login ----

func (p *player) loginForm(w http.ResponseWriter, hidden bool, code int, problem string) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	notice := ""
	if p.w.stage() >= 1 {
		notice = flagBox(flagRecon)
		if hidden && p.w.stage() == 1 {
			notice += `<div class="notice ok">你找到了藏起來的入口。</div>`
		}
	}
	errBox := ""
	if problem != "" {
		errBox = `<div class="notice warning">` + html.EscapeString(problem) + ` 已嘗試 ` + strconv.Itoa(p.w.attempts) + ` 次。</div>`
	}
	w.WriteHeader(code)
	fmt.Fprintf(w, `<!doctype html><html lang="zh-Hant-TW"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>登入 – 角落</title>
<link rel="stylesheet" href="/wp-admin/admin.css"></head><body class="login-body">
<div id="login"><div class="login-mark">C</div><h1>角落</h1>
<div class="panel">%s%s<form method="post" action="%s">
<label for="user_login">使用者名稱或電子郵件</label><input id="user_login" name="log" autocomplete="username" autofocus>
<label for="user_pass">密碼</label><input id="user_pass" name="pwd" type="password" autocomplete="current-password">
<button id="wp-submit" class="primary">登入</button></form>
<p class="hint">入口換過一次，舊的 <code>/wp-admin/</code> 已經不給登入了。</p></div>
<div class="login-foot">角落　/　WordPress 6.4.1</div></div></body></html>`,
		notice, errBox, map[bool]string{true: hiddenPath, false: "/wp-login.php"}[hidden])
}

func flagBox(flag string) string {
	return `<div class="notice flag">本關通過 <code>` + html.EscapeString(flag) + `</code></div>`
}

func (p *player) login(w http.ResponseWriter, r *http.Request) {
	hidden := strings.HasPrefix(r.URL.Path, "/corner-admin")
	if !hidden && p.w.stage() < 1 {
		nginx404(w)
		return
	}
	p.w.mu.Lock()
	if hidden {
		p.w.advance(1)
	}
	user, pass := r.FormValue("log"), r.FormValue("pwd")
	ok := strings.EqualFold(user, adminUser) && pass == adminPass
	if ok {
		id := p.w.newSession()
		p.w.mu.Unlock()
		http.SetCookie(w, &http.Cookie{Name: "wordpress_logged_in_corner", Value: id, Path: "/", HttpOnly: true, SameSite: http.SameSiteLaxMode})
		target := r.FormValue("redirect_to")
		if target == "" || !strings.HasPrefix(target, "/") {
			target = "/wp-admin/"
		}
		http.Redirect(w, r, target, http.StatusSeeOther)
		return
	}
	p.w.attempts++
	p.w.mu.Unlock()
	problem := "密碼不正確。"
	if !strings.EqualFold(user, adminUser) {
		problem = "找不到這個使用者。"
	}
	p.loginForm(w, hidden, http.StatusUnauthorized, problem)
}

func (p *player) logout(w http.ResponseWriter, r *http.Request) {
	if c, err := r.Cookie("wordpress_logged_in_corner"); err == nil {
		p.w.mu.Lock()
		delete(p.w.sessions, c.Value)
		p.w.mu.Unlock()
	}
	http.Redirect(w, r, "/wp-login.php", http.StatusSeeOther)
}

// ---- admin ----

const adminHead = `<!doctype html><html lang="zh-Hant-TW"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>%s ‹ 角落 — WordPress</title>
<link rel="stylesheet" href="/wp-admin/admin.css"><script src="/wp-admin/admin.js" defer></script></head><body class="wp-admin">`

func (p *player) adminLayout(w http.ResponseWriter, r *http.Request, title, page, body string) {
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, adminHead, html.EscapeString(title))
	fmt.Fprint(w, `<div id="wpadminbar"><div><a href="/wp-admin/" class="mark">◆ 角落</a></div><div><a href="/" target="_top">前往網站</a><a href="/wp-admin/logout">登出</a></div></div>
<nav class="admin-menu">`)
	items := [][3]string{
		{"/wp-admin/", "home", "控制台"},
		{"/wp-admin/posts", "note", "文章"},
		{"/wp-admin/media", "image", "媒體庫"},
		{"/wp-admin/backup", "history", "Corner Backup"},
		{"/wp-admin/api", "key", "內部還原 API"},
	}
	for _, it := range items {
		cur := ""
		if it[0] == page {
			cur = ` aria-current="page"`
		}
		fmt.Fprintf(w, `<a href="%s"%s>%s</a>`, it[0], cur, it[2])
	}
	fmt.Fprintf(w, `</nav><div class="wpcontent"><div class="wrap">%s<div class="wpfoot">感謝使用 WordPress。6.4.1 版</div></div></div></body></html>`, body)
}

func (p *player) bump(w http.ResponseWriter, stage int) {
	p.w.mu.Lock()
	p.w.advance(stage)
	p.w.mu.Unlock()
}

func (p *player) dashboard(w http.ResponseWriter, r *http.Request) {
	var extra string
	if p.w.stage() >= 2 {
		extra = flagBox(flagLogin)
	}
	token := viewerToken()
	body := extra + `<h1>控制台</h1>
<div class="notice warning">資料庫是 11 月 26 日搬過來的副本。文章與首頁圖還沒對回來。</div>
<div class="grid">
 <div class="card"><h2>網站概況</h2><div class="inside"><p>` + strconv.Itoa(len(p.w.site().Posts)) + ` 篇文章　·　2 個媒體檔</p><p><a class="button" href="/" target="_top">造訪網站</a></p></div></div>
 <div class="card"><h2>工作佇列</h2><div class="inside"><p>Corner Backup 最後一次成功備份：<b>11 月 12 日 23:59</b></p><p><a href="/wp-admin/backup">管理備份</a></p></div></div>
</div>
<div class="card"><h2>內部還原 API <span>除錯用</span></h2><div class="inside">
 <p class="muted">目前登入者的唯讀權杖，貼給本機腳本用。5 分鐘後失效。</p>
 <pre class="token" id="token">` + token + `</pre>
 <p><button class="button" data-copy="#token">複製</button> <a href="/wp-admin/api">看用法</a></p>
</div></div>`
	p.adminLayout(w, r, "控制台", "/wp-admin/", body)
}

type adminDraft struct {
	At, Title, Body string
}

var adminDrafts = []adminDraft{
	{
		At: "2023/11/12 23:30", Title: "（無標題）",
		Body: "剛剛分開了，跟她說我們都沒有不好，只是不適合。她說牙刷丟掉就好，我沒丟，放著先不管。",
	},
	{
		At: "2023/11/09 23:40", Title: "（無標題）",
		Body: "她十點半就到樓下了。鞋穿好站在門口發呆，完全不知道下去第一句要講什麼。",
	},
	{
		At: "2023/11/06 23:48", Title: "（無標題）",
		Body: "吃飯前講一聲就好了，到底幹嘛提以前的事。她叫我回去找前女友，手機丟在旁邊，完全不知道怎麼回。",
	},
	{
		At: "2023/11/05 23:15", Title: "備份照片時，怎麼知道有沒有漏掉檔案？",
		Body: "平常照片都照月份分資料夾存，剛剛整理備份看到十一月只有一張，還以為同步腳本又掛了。回去翻了一下才發現這個月她真的只傳過一張圖，還是截小琪的限動。\n\n問她怎麼最近都不傳東西了，她回說會變回以前那樣叫我放心，聽起來反而怪怪的。",
	},
	{
		At: "2023/11/01 23:20", Title: "WordPress 登入頁一直出錯的那天",
		Body: "昨晚七點多登入頁開始噴錯，原本要出門吃飯想說先看一下，結果查完那群人都散場了。今天她傳小琪去墾丁的照片，我一時口氣很差回她要那種的就去找那種的，講完就後悔了。八月答應過要帶她去墾丁，到現在特休都還沒請。",
	},
	{
		At: "2023/10/30 23:05", Title: "密碼不要用生日",
		Body: "八月底那篇本來有寫一段不要拿生日當密碼，剛翻修訂紀錄才發現我發出去前刪掉了。交往第一週把手機密碼設成她生日，她以為設她生日就是讓她看的意思。\n\n今天換掉了，隨手改成 0404，晚上吃飯解鎖的時候被她看到。",
	},
	{
		At: "2023/10/22 23:30", Title: "不用的外掛可以直接刪嗎？",
		Body: "整理後台看到一堆舊外掛，忘記當初裝來幹嘛的，先擺著有空再清。晚上以為她介意前女友送的手機殼就把殼丟了，還拍照給她看，結果她說她又沒叫我丟，反而更生氣。明天垃圾車來再說。",
	},
	{
		At: "2023/10/18 23:50", Title: "修 bug 前先設鬧鐘",
		Body: "禮拜三提醒設七點根本來不及，七點響才從公司出發，騎過去加找車位至少半小時。到的時候她臉超臭，說不是要我道歉是要我哄她，還好點了甜點有消氣。鬧鐘改成六點半了，下禮拜三不能再遲到。",
	},
	{
		At: "2023/10/15 23:10", Title: "WordPress 的編輯能改誰的文章？",
		Body: "朋友問給別人編輯權限會不會看到未發表的草稿，平常都自己寫，改天測一下再回他。剛她抱怨媽媽又拿表姊出來比，我跟著唸了兩句，結果她說她可以說我不行。這題無解。",
	},
	{
		At: "2023/09/25 20:20", Title: "有幾條連線一直沒關",
		Body: "下午把連線上限調高，下班前又塞滿。明天進公司再查，先改一下這邊的版面。我六點半就到家了，單純累了不想講電話，隨口說今天要加班。",
	},
}

func (p *player) adminPosts(w http.ResponseWriter, r *http.Request) {
	var rows strings.Builder
	for _, a := range p.w.site().Posts {
		fmt.Fprintf(&rows, `<tr><td><b>%s</b><br><span class="muted">%s</span></td><td>阿哲</td><td>%s</td><td>%s</td></tr>`,
			html.EscapeString(a.Title), html.EscapeString(a.Excerpt), html.EscapeString(a.Category), a.Date)
	}
	var drafts strings.Builder
	for _, d := range adminDrafts {
		var inner strings.Builder
		for _, para := range strings.Split(d.Body, "\n\n") {
			fmt.Fprintf(&inner, `<p>%s</p>`, html.EscapeString(para))
		}
		fmt.Fprintf(&drafts, `<details class="draft"><summary><span class="tag">草稿</span><b>%s</b><time>%s</time></summary><div class="draft-body">%s</div></details>`,
			html.EscapeString(d.Title), html.EscapeString(d.At), inner.String())
	}
	p.adminLayout(w, r, "文章", "/wp-admin/posts",
		`<h1>文章</h1><h2>草稿（未公開）</h2><p class="muted">只有登入後台才看得到，不會出現在公開首頁。</p><div class="drafts">`+drafts.String()+`</div>`+
			`<h2>已發表</h2><table class="wide"><thead><tr><th>標題</th><th>作者</th><th>分類</th><th>日期</th></tr></thead><tbody>`+rows.String()+`</tbody></table>`)
}

func (p *player) adminMedia(w http.ResponseWriter, r *http.Request) {
	s := p.w.site()
	p.adminLayout(w, r, "媒體庫", "/wp-admin/media", `<h1>媒體庫</h1>
<div class="grid"><div class="card"><div class="inside"><img class="thumb" src="`+s.Image+`" alt="手機版首頁圖"><p>corner-640.jpg　640 × 380</p></div></div>
<div class="card"><div class="inside"><img class="thumb" src="`+s.ImageWide+`" alt="電腦版首頁圖"><p>corner-1086.jpg　1086 × 462</p></div></div></div>`)
}

func (p *player) adminBackup(w http.ResponseWriter, r *http.Request) {
	files, _ := p.w.vfs.list(backupDir)
	var rows strings.Builder
	for _, f := range files {
		if f.Dir {
			continue
		}
		fmt.Fprintf(&rows, `<tr><td>%s</td><td>%s</td><td>%d KB</td><td><a class="button" href="/wp-content/plugins/corner-backup/download.php?file=%s">下載</a></td></tr>`,
			html.EscapeString(f.Name), f.Mod.Format("2006-01-02 15:04"), (f.Size+1023)/1024, url.QueryEscape(f.Name))
	}
	body := `<h1>Corner Backup</h1>
<div class="notice">備份存在主機的 <code>/var/www/corner/backups</code>。外掛只負責把檔名接起來，權限交給 WordPress。</div>
<table class="wide"><thead><tr><th>檔案</th><th>時間</th><th>大小</th><th></th></tr></thead><tbody>` + rows.String() + `</tbody></table>
<p class="muted">外掛會把 <code>file</code> 直接接在 <code>wp-content/uploads</code> 後面再讀檔，所以這裡的檔名按下去不一定抓得到。下載邏輯在 <a href="/wp-content/plugins/corner-backup/download.phps">download.phps</a>。</p>`
	if p.w.stage() >= 3 {
		body = flagBox(flagTraversal) + body
	}
	p.adminLayout(w, r, "Corner Backup", "/wp-admin/backup", body)
}

func (p *player) adminAPI(w http.ResponseWriter, r *http.Request) {
	token := viewerToken()
	body := `<h1>內部還原 API</h1>
<p>本機還原腳本用的內部端點，正式上線前會再加上防火牆限制。控制台只提供 <code>viewer</code> 權杖，要還原快照得用 <code>deployer</code>。</p>
<table class="wide"><tbody>
<tr><th>GET</th><td><code>/api/internal/status</code></td><td>查詢目前狀態（<code>viewer</code> / <code>deployer</code> 皆可）</td></tr>
<tr><th>POST</th><td><code>/api/internal/restore</code></td><td>套用快照（需 <code>deployer</code>）</td></tr>
</tbody></table>
<h2>目前的唯讀權杖</h2><pre class="token" id="token">` + token + `</pre>
<p><button class="button" data-copy="#token">複製</button></p>
<p class="muted">JWT 採用 HS256，密鑰規則記在備份環境檔。</p>
<p class="muted">token 就是 <code>header.payload</code> 兩段 base64url 用點接起來，尾巴再接一段 HMAC-SHA256（同一把密鑰）的簽章。驗證端只讀 <code>role</code>，填 <code>deployer</code>；<code>exp</code> 有填就得是未來時間。</p>`
	if p.w.stage() >= 3 {
		body = flagBox(flagTraversal) + body
	}
	p.adminLayout(w, r, "內部還原 API", "/wp-admin/api", body)
}

// ---- the vulnerable download ----

func (p *player) download(w http.ResponseWriter, r *http.Request) {
	raw := r.URL.Query().Get("file")
	if raw == "" {
		http.Error(w, "缺少 file 參數。", http.StatusBadRequest)
		return
	}
	// The documented single-pass filter. It removes every literal "../"
	// once, so "....//" becomes "../" and survives.
	rel := strings.ReplaceAll(raw, "../", "")
	target := p.w.vfs.resolve(uploadDir, rel)
	data, _, err := p.w.vfs.get(target)
	if err != nil {
		http.Error(w, "找不到備份檔："+target, http.StatusNotFound)
		return
	}
	if target == envFile {
		p.bump(w, 3)
	}
	w.Header().Set("Content-Type", "application/octet-stream")
	w.Header().Set("Content-Disposition", `attachment; filename="`+pathBase(target)+`"`)
	w.Write(data)
}

func pathBase(p string) string {
	if i := strings.LastIndexByte(p, '/'); i >= 0 {
		return p[i+1:]
	}
	return p
}

func (p *player) pluginSource(w http.ResponseWriter, r *http.Request) {
	name := strings.TrimSuffix(r.PathValue("name"), "s")
	if !strings.HasSuffix(name, ".php") && !strings.HasSuffix(name, ".txt") {
		name += ".php"
	}
	data, _, err := p.w.vfs.get(pluginDir + "/" + name)
	if err != nil {
		http.NotFound(w, r)
		return
	}
	w.Header().Add("Content-Type", "text/plain; charset=utf-8")
	w.Write(data)
}

func (p *player) upload(w http.ResponseWriter, r *http.Request) {
	name := r.PathValue("name")
	img := p.w.image(name)
	if img == nil {
		http.NotFound(w, r)
		return
	}
	w.Header().Set("Content-Type", "image/jpeg")
	w.Header().Set("Cache-Control", "no-store")
	w.Write(img)
}

func (p *player) browse(w http.ResponseWriter, r *http.Request) {
	target := r.URL.Query().Get("path")
	if target == "" || !strings.HasPrefix(target, "/") {
		target = "/"
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(w, `<!doctype html><html lang="zh-Hant-TW"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>瀏覽器</title>
<link rel="stylesheet" href="/site/site.css"><style>
#browser form{flex:1;display:flex;min-width:0;margin:0}
#browser input{flex:1;min-width:0;border:0;background:none;font:inherit;color:inherit;outline:none}
#bookmarks{display:flex;align-items:center;gap:6px;padding:4px 14px;background:#efece4;border-bottom:1px solid var(--border);font:12px/1.3 sans-serif;color:#555a55}
#bookmarks button{padding:3px 9px;border-radius:6px;min-height:24px;background:#ffffff88;border:1px solid #4c39131c}
#bookmarks button:hover{background:#ffffffd8}
#bookmarks code{font:11px ui-monospace,monospace;opacity:.72}
@media (max-width:480px){#bookmarks{display:none}}
#frame{flex:1;border:0;background:#fcf8ef;width:100%%}
</style></head><body><header id="browser">
<button type="button" data-act="back" title="上一頁" aria-label="上一頁">‹</button>
<button type="button" data-act="reload" title="重新整理" aria-label="重新整理">⟳</button>
<form id="go"><span class="address">%s<input id="path" value="%s" spellcheck="false" aria-label="網址"></span></form>
</header><nav id="bookmarks" aria-label="書籤">
<button type="button" data-go="/">首頁</button>
<button type="button" data-go="/wp-admin/">舊書籤 <code>/wp-admin/</code></button>
</nav><iframe id="frame" src="%s" title="角落"></iframe>
<script src="/site/browse.js"></script></body></html>`, html.EscapeString(requestHost(r)), html.EscapeString(target), html.EscapeString(target))
}
