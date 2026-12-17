package app

import "testing"

func TestSafeRedirect(t *testing.T) {
	good := []string{
		"/wp-admin/",
		"/wp-admin/plugins.php",
		"/internal",
		"/a/b?x=1",
	}
	for _, v := range good {
		if got := safeRedirect(v); got != v {
			t.Errorf("safeRedirect(%q) = %q, want %q", v, got, v)
		}
	}

	bad := []string{
		"",
		"https://evil.example",
		"//evil.example",
		"/\\evil.example",
		"/%0d%0aLocation:%20https://evil.example",
		"javascript:alert(1)",
		"/\r\nLocation: https://evil.example",
	}
	for _, v := range bad {
		if got := safeRedirect(v); got != "" {
			t.Errorf("safeRedirect(%q) = %q, want empty", v, got)
		}
	}
}
