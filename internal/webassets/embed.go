// Package webassets embeds the game in the executable. The photo album is
// separate from the public asset directory so it can follow chapter progress.
package webassets

import "embed"

//go:embed assets/*
var FS embed.FS

//go:embed photos/*.webp
var Photos embed.FS

//go:embed trial/*
var Trial embed.FS
