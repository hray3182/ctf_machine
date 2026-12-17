package jail

import (
	"errors"
	"os"
	"path/filepath"
	"testing"
)

func TestResolveAllowsInSandboxTraversal(t *testing.T) {
	root := t.TempDir()
	base := filepath.Join(root, "public", "wp-content", "plugins", "corner-backup")
	if err := os.MkdirAll(base, 0o700); err != nil {
		t.Fatal(err)
	}
	want := filepath.Join(root, "wp-config.php.bak")
	if err := os.WriteFile(want, []byte("x"), 0o600); err != nil {
		t.Fatal(err)
	}

	got, err := Resolve(root, base, "../../../../wp-config.php.bak")
	if err != nil {
		t.Fatal(err)
	}
	if got != want {
		t.Fatalf("got %q, want %q", got, want)
	}
}

func TestResolveBlocksEscape(t *testing.T) {
	root := t.TempDir()
	base := filepath.Join(root, "public", "wp-content", "plugins", "corner-backup")

	_, err := Resolve(root, base, "../../../../../../etc/passwd")
	if !errors.Is(err, ErrEscape) {
		t.Fatalf("expected ErrEscape, got %v", err)
	}
}

func TestResolveBackslashes(t *testing.T) {
	root := t.TempDir()
	base := filepath.Join(root, "public", "wp-content", "plugins", "corner-backup")
	want := filepath.Join(root, "wp-config.php.bak")

	got, err := Resolve(root, base, `..\..\..\..\wp-config.php.bak`)
	if err != nil {
		t.Fatal(err)
	}
	if got != want {
		t.Fatalf("got %q, want %q", got, want)
	}
}
