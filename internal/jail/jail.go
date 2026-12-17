// Package jail keeps user-controlled paths inside a sandbox root while still
// allowing the intentional traversal that the challenge is about.
package jail

import (
	"errors"
	"path/filepath"
	"strings"
)

// ErrEscape means the resolved path would leave the sandbox root.
var ErrEscape = errors.New("path escapes sandbox")

// Resolve joins base and name the naive way (keeping ../ working), then makes
// sure the result is still inside root. base itself must be inside root.
func Resolve(root, base, name string) (string, error) {
	if name == "" {
		return "", errors.New("empty path")
	}

	// Treat both separators as path separators so the challenge behaves the
	// same on Windows and on a Linux dev machine.
	name = strings.ReplaceAll(name, `\`, "/")
	joined := filepath.Join(base, filepath.FromSlash(name))

	abs, err := filepath.Abs(joined)
	if err != nil {
		return "", err
	}
	rootAbs, err := filepath.Abs(root)
	if err != nil {
		return "", err
	}
	rel, err := filepath.Rel(rootAbs, abs)
	if err != nil {
		return "", err
	}
	if rel == ".." || strings.HasPrefix(rel, ".."+string(filepath.Separator)) {
		return "", ErrEscape
	}
	return abs, nil
}
