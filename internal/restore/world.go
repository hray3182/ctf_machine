package restore

import (
	"crypto/rand"
	"encoding/hex"
	"sync"
	"time"
)

// Stage counts completed jobs: 0 recon, 1 login, 2 traversal, 3 forged
// token, 4 restored. The four flags are fixed so screenshots and answer
// sheets stay readable between runs.
const (
	flagRecon     = "FLAG{l3ft_th3_k3y_und3r_th3_m4t}"
	flagLogin     = "FLAG{y0u_s41d_y0u_w0uld_ch4ng3_1t}"
	flagTraversal = "FLAG{0nc3_1s_n3v3r_3n0ugh}"
	flagRestore   = "FLAG{h0w_b0r1ng_4nd_5m411}"

	adminUser  = "owen"
	adminPass  = "corner0815"
	hiddenPath = "/corner-admin-2023/"
	apiSecret  = "corner-deploy-7f2a"
	snapshot   = "2023-11-12"
)

var flags = [4]string{flagRecon, flagLogin, flagTraversal, flagRestore}

type world struct {
	mu       sync.Mutex
	level    int
	sessions map[string]bool
	attempts int
	vfs      *vfs
	images   *imageSet
	posts    []article
	created  time.Time
}

func newWorld(images *imageSet, posts []article) *world {
	w := &world{
		sessions: map[string]bool{},
		vfs:      newVFS(),
		images:   images,
		posts:    posts,
		created:  time.Now(),
	}
	seed(w.vfs)
	return w
}

func (w *world) reset() {
	w.mu.Lock()
	defer w.mu.Unlock()
	w.level = 0
	w.attempts = 0
	w.sessions = map[string]bool{}
	w.vfs = newVFS()
	seed(w.vfs)
	w.created = time.Now()
}

func (w *world) advance(n int) {
	if w.level < n {
		w.level = n
	}
}

func (w *world) newSession() string {
	var b [18]byte
	rand.Read(b[:])
	id := hex.EncodeToString(b[:])
	w.sessions[id] = true
	w.attempts = 0
	w.advance(2)
	return id
}

func (w *world) loggedIn(id string) bool { return id != "" && w.sessions[id] }

type receipt struct {
	Flag  string   `json:"flag"`
	Lines []string `json:"lines"`
}

type siteView struct {
	Title       string    `json:"title"`
	Tagline     string    `json:"tagline"`
	Image       string    `json:"image"`
	ImageWide   string    `json:"image_wide"`
	Defaced     bool      `json:"defaced"`
	Posts       []article `json:"posts"`
	RestoreTime string    `json:"restore_time,omitempty"`
}

type view struct {
	Stage    int       `json:"stage"`
	Flags    []string  `json:"flags"`
	LoggedIn bool      `json:"logged_in"`
	User     string    `json:"user,omitempty"`
	Restored bool      `json:"restored"`
	Site     siteView  `json:"site"`
	Receipt  *receipt  `json:"receipt,omitempty"`
	Attempts int       `json:"attempts"`
	Elapsed  int       `json:"elapsed"`
	Stages   [4]string `json:"stages"`
}

var stageNames = [4]string{"recon", "login", "traversal", "forged"}

func (w *world) snapshot(session string) view {
	v := view{
		Stage:    w.level,
		LoggedIn: w.loggedIn(session),
		Restored: w.level >= 4,
		Attempts: w.attempts,
		Elapsed:  int(time.Since(w.created).Seconds()),
		Stages:   stageNames,
		Flags:    []string{},
	}
	if v.LoggedIn {
		v.User = adminUser
	}
	for i := 0; i < w.level && i < len(flags); i++ {
		v.Flags = append(v.Flags, flags[i])
	}
	v.Site = w.site()
	if w.level >= 4 {
		v.Receipt = &receipt{
			Flag: flagRestore,
			Lines: []string{
				"CORNER / RESTORE OK",
				"snapshot  2023-11-12 23:58",
				"hero      2 / 2",
				"token     deployer (forged)",
				"by        127.0.0.1",
			},
		}
	}
	return v
}

// The attacker left the old mobile crop in place and replaced the latest post.
func (w *world) site() siteView {
	s := siteView{
		Title:     "角落 – 維修中",
		Tagline:   "先把東西搬過來，文章晚點補",
		Image:     "/wp-content/uploads/2023/08/corner-640.jpg",
		ImageWide: "/wp-content/uploads/2023/08/corner-640.jpg",
		Defaced:   true,
	}
	s.Posts = []article{
		{
			Slug:     "note",
			Title:    "主機維修公告",
			Date:     "2023-11-26",
			Category: "公告",
			Excerpt:  "站台整理中，暫停更新。",
			Body:     "<p>系統維護中，部分頁面與首頁圖片暫時調整。</p>",
		},
	}
	// Only the newest post was replaced. Everything older is still readable,
	// which is where the login and backup hints live.
	for _, a := range w.posts {
		if a.Slug != "last-post" {
			s.Posts = append(s.Posts, a)
		}
	}
	if w.level >= 4 {
		s = siteView{
			Title:       "角落",
			Tagline:     "靠窗那個位子，兩杯咖啡",
			Image:       "/wp-content/uploads/2023/08/corner-640.jpg",
			ImageWide:   "/wp-content/uploads/2023/08/corner-1086.jpg",
			Posts:       w.posts,
			RestoreTime: "2023-11-12 23:58",
		}
	}
	// Before the restore the mobile crop is the wrong one; after it the same
	// URL serves the newer file, so the page visibly changes.
	return s
}

func (w *world) article(slug string) (article, bool) {
	for _, a := range w.site().Posts {
		if a.Slug == slug {
			return a, true
		}
	}
	return article{}, false
}
