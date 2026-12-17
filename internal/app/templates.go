package app

import (
	"embed"
	"html/template"
	"io"
)

//go:embed views/*.html
var views embed.FS

type templates struct {
	pages *template.Template
}

func newTemplates() *templates {
	return &templates{template.Must(template.ParseFS(views, "views/*.html"))}
}

func (t *templates) execute(w io.Writer, name string, data pageData) error {
	return t.pages.ExecuteTemplate(w, name, data)
}
