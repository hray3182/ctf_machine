package app

import (
	"io/fs"
	"net/http"
	"os"

	"storyctf/internal/puzzles"
	"storyctf/internal/story"
	"storyctf/internal/webassets"
)

type challengeData struct {
	Earned                            []string
	Latest                            string
	Revisions                         []puzzles.Revision
	Batches                           []puzzles.Batch
	TestTray                          puzzles.Batch
	TestPrint                         string
	Receipts                          []puzzles.Receipt
	CalibrationStamp, CalibrationText string
}

// Only the artifacts on this page enter its template. Later stages have
// separate routes and the reader never receives an unsolved answer.
func challengePage(book *puzzles.Book, page string, completed int) *challengeData {
	data := &challengeData{}
	switch page {
	case "portal":
		data.Earned = book.Earned(completed)
		if completed > 0 {
			data.Latest = data.Earned[completed-1]
		}
	case "revisions":
		data.Revisions = puzzles.Revisions
	case "room":
		data.Batches = puzzles.Batches
		data.TestTray = puzzles.TestTray
		data.TestPrint = puzzles.TestPrint
	case "archive":
		data.Receipts = puzzles.Receipts
		data.CalibrationStamp = puzzles.CalibrationStamp
		data.CalibrationText = puzzles.CalibrationText
	}
	return data
}

// In this edition the player already owns a read-only copy of the dashboard.
// There are no real device files, subprocesses or shell endpoints.
func (a *App) mountChallenge(mux *http.ServeMux) {
	assets, err := fs.Sub(webassets.Trial, "trial")
	if err != nil {
		panic(err)
	}
	if a.cfg.Dev {
		assets = os.DirFS("internal/webassets/trial")
	}
	mux.Handle("/trial/", http.StripPrefix("/trial/", http.FileServer(http.FS(assets))))
	gate := func(minimum int, name, title string) http.HandlerFunc {
		return func(w http.ResponseWriter, r *http.Request) {
			if a.gameState(r).Completed() < minimum {
				http.Redirect(w, r, "/", http.StatusSeeOther)
				return
			}
			data := pageData{Title: title}
			switch name {
			case "archive":
				data.Archive = a.archive
				data.Log = story.Log
			case "uploads":
				data.Photos = a.archive.Photos
			case "drafts":
				data.Archive = a.archive
				data.Drafts = story.Drafts
			}
			a.render(w, r, name, data)
		}
	}
	mux.HandleFunc("GET /wp-admin/{$}", gate(0, "revisions", "修訂紀錄"))
	mux.HandleFunc("GET /wp-admin/revision.php", gate(0, "revisions", "修訂紀錄"))
	mux.HandleFunc("GET /wp-admin/edit.php", gate(0, "drafts", "草稿"))
	mux.HandleFunc("GET /wp-admin/upload.php", gate(2, "uploads", "媒體庫"))
	mux.HandleFunc("GET /room", gate(1, "room", "阿哲的書桌"))
	mux.HandleFunc("GET /internal", gate(2, "archive", "私訊與回條"))
	mux.Handle("GET /wp-login.php", http.RedirectHandler("/wp-admin/", http.StatusSeeOther))
	mux.Handle("GET /wp-admin/options-general.php", http.RedirectHandler("/room", http.StatusSeeOther))
}
