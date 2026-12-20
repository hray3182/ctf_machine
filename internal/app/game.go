package app

import (
	"net/http"

	"storyctf/internal/chapters"
	"storyctf/internal/story"
	"storyctf/internal/webassets"
)

// The backup browser is a collection of fictional menu items. A selection
// never becomes a disk path, command or external request.
type archiveItem struct {
	ID, Name, Note string
	Folder         bool
}

type archiveFolder struct {
	Name, Parent string
	Items        []archiveItem
}

var folders = map[string]archiveFolder{
	"corner": {"corner-backup", "plugins", []archiveItem{
		{"welcome", "welcome.txt", "使用說明", false},
		{"version", "changes.txt", "版本紀錄", false},
	}},
	"plugins": {"plugins", "content", []archiveItem{
		{"corner", "corner-backup", "0.3", true},
	}},
	"content": {"wp-content", "public", []archiveItem{
		{"plugins", "plugins", "外掛", true},
		{"uploads", "uploads", "媒體", true},
	}},
	"uploads": {"uploads", "content", []archiveItem{
		{"backup", "backup", "備份清單", true},
	}},
	"backup": {"backup", "uploads", []archiveItem{
		{"manifest", "README.txt", "移動紀錄", false},
		{"corrupt", "corner-2023-11-12.zip", "0 B", false},
	}},
	"public": {"public", "home", []archiveItem{
		{"content", "wp-content", "網站內容", true},
		{"readme", "readme.html", "站台資訊", false},
	}},
	"home": {"角落", "", []archiveItem{
		{"public", "public", "網站根目錄", true},
		{"live", "wp-config.php", "使用中", false},
		{"snapshot", "wp-config.php.bak", "2023/11/12 23:59", false},
	}},
}

var notes = map[string]string{
	"welcome":  "如果你在這個資料夾裡找不到備份，請先去媒體庫看搬移紀錄。上個月我把設定檔的副本搬走了，怕哪天整理照片的時候一起刪掉。\n\n阿哲",
	"version":  "10/03　Corner Backup 已經更新到 0.3 版。\n10/17　外掛現在會在每天 23:59 另外儲存一份設定檔。",
	"manifest": "11/12　23:58　整站壓縮檔損毀。\n11/12　23:59　設定檔的副本移到 public 的上一層。",
	"corrupt":  "這份壓縮檔裡沒有任何檔案。請打開旁邊的 README.txt，查看當晚的備份紀錄。",
	"readme":   "角落　／　WordPress\n站長　阿哲\n你現在看到的 public 資料夾就是「角落」的網站根目錄。",
	"live":     "網站正在使用這份設定檔。外掛另外存了一份副本，檔名的結尾多了 .bak。",
}

func (a *App) handlePluginPage(w http.ResponseWriter, r *http.Request) {
	data := pageData{Title: "Corner Backup", FolderID: r.URL.Query().Get("folder")}
	if _, ok := folders[data.FolderID]; !ok {
		data.FolderID = "corner"
	}
	data.Folder = folders[data.FolderID]
	for _, item := range data.Folder.Items {
		if !item.Folder && item.ID == r.URL.Query().Get("item") {
			data.FileName = item.Name
			data.FileText = notes[item.ID]
			if item.ID == "snapshot" && a.gameState(r).Completed() >= 1 {
				data.Flag2 = chapters.Flag(2)
				data.Pass = chapters.DeployKey()
			}
			break
		}
	}
	a.render(w, r, "plugin", data)
}

func (a *App) handleDrafts(w http.ResponseWriter, r *http.Request) {
	a.render(w, r, "drafts", pageData{Title: "草稿", Drafts: story.Drafts, Archive: a.archive})
}

func (a *App) handleUploads(w http.ResponseWriter, r *http.Request) {
	data := pageData{Title: "媒體庫"}
	if a.gameState(r).Completed() >= 2 {
		data.Photos = a.archive.Photos
		data.Pass = chapters.DeployKey()
	}
	a.render(w, r, "uploads", data)
}

func (a *App) handlePhoto(w http.ResponseWriter, r *http.Request) {
	name := r.PathValue("name")
	if name != "0815-cafe-corner.webp" && name != "0828-cat.webp" && a.gameState(r).Completed() < 2 {
		http.NotFound(w, r)
		return
	}
	http.ServeFileFS(w, r, webassets.Photos, "photos/"+name)
}

func (a *App) handleRestore(w http.ResponseWriter, r *http.Request) {
	if a.gameState(r).Completed() != 3 {
		http.Redirect(w, r, "/", http.StatusSeeOther)
		return
	}
	var choices []story.Message
	for _, photo := range a.archive.Photos {
		switch photo.Day {
		case "0712", "0815", "0828", "1109":
			choices = append(choices, photo)
		}
	}
	a.render(w, r, "restore", pageData{Title: "還原首頁", Photos: choices, Posts: a.publicPosts(), Drafts: story.Drafts})
}

func (a *App) handleEnding(w http.ResponseWriter, r *http.Request) {
	if !a.gameState(r).Restored {
		http.Redirect(w, r, "/restore", http.StatusSeeOther)
		return
	}
	a.render(w, r, "ending", pageData{Title: "片尾", Posts: a.publicPosts(), Drafts: story.Drafts})
}

func (a *App) showArchive(w http.ResponseWriter, r *http.Request) {
	a.render(w, r, "archive", pageData{Title: "還原預覽", Flag3: chapters.Flag(3), Archive: a.archive, Log: story.Log})
}
