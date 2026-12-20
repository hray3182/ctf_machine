package app

import (
	"embed"
	"html/template"
	"io"
	"io/fs"
	"os"
)

//go:embed views/*.html challenge/*.html
var views embed.FS

type templates struct{ pages *template.Template }

func newTemplates(challenge, live bool) (*templates, error) {
	var files fs.FS = views
	if live {
		files = os.DirFS("internal/app")
	}
	p, err := template.ParseFS(files, "views/*.html")
	if err == nil && challenge {
		p, err = p.ParseFS(files, "challenge/*.html")
	}
	if err != nil {
		return nil, err
	}
	return &templates{p}, nil
}

func (t *templates) execute(w io.Writer, name string, data pageData) error {
	return t.pages.ExecuteTemplate(w, name, data)
}
