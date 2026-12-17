package app

import (
	"fmt"
	"os"
	"path/filepath"
	"strings"

	"storyctf/internal/chapters"
)

// seed creates the fake WordPress tree. Files are only written when missing so
// a restart does not clobber anything the player poked at.
func (a *App) seed() error {
	root := a.sandbox
	dirs := []string{
		filepath.Join(root, "public", "wp-content", "plugins", "corner-backup"),
		filepath.Join(root, "public", "wp-content", "uploads", "backup"),
	}
	for _, d := range dirs {
		if err := os.MkdirAll(d, 0o700); err != nil {
			return err
		}
	}

	files := map[string]string{
		filepath.Join(root, "wp-config.php"):                                                    wpConfigLive(),
		filepath.Join(root, "wp-config.php.bak"):                                                wpConfigBackup(),
		filepath.Join(root, "public", "wp-content", "plugins", "corner-backup", "download.php"): pluginSource,
		filepath.Join(root, "public", "wp-content", "plugins", "corner-backup", "welcome.txt"):  "Corner Backup 0.3 — restore helper\n\nUse the file parameter to download a stored backup.\n",
		filepath.Join(root, "public", "wp-content", "uploads", "backup", "README.txt"):          backupReadme,
	}
	for path, content := range files {
		if _, err := os.Stat(path); err == nil {
			continue
		}
		if err := os.WriteFile(path, []byte(content), 0o600); err != nil {
			return err
		}
	}
	return nil
}

func wpConfigLive() string {
	return `<?php
/**
 * Corner — production configuration (restored copy)
 */
` + wpConfigBody
}

func wpConfigBackup() string {
	return `<?php
/**
 * Corner — production configuration
 * Backup created by Corner Backup 0.3 on 2023-11-12 23:59
 *
 * NOTE: this file lives one level above the web root.
 * TODO: delete before handing the backup over.
 */
` + wpConfigBody + `
// restore note: {{FLAG:2}}
`
}

const wpConfigBody = `define('DB_NAME', 'corner');
define('DB_USER', 'corner');
define('DB_PASSWORD', 'c0rn3r-pr0d-2023');
define('DB_HOST', 'localhost');
define('DB_CHARSET', 'utf8mb4');
define('AUTH_KEY', 'q3T!8vKp2sH7xL0mN4rW6yB1cD5fG9j');
define('AUTH_SALT', 'z8Y2uI5oP1aS4dF7gH0jK3lM6nQ9rT2v');
define('CORNER_DEPLOY_KEY', '{{DEPLOY_KEY}}');
define('CORNER_RESTORE_URL', '/internal');
$table_prefix = 'wp_';
define('WP_DEBUG', false);
define('WP_HOME', '{{SITE_URL}}');
define('WP_SITEURL', '{{SITE_URL}}');
`

const pluginSource = `<?php
/**
 * Plugin Name: Corner Backup
 * Version: 0.3
 * Description: Emergency restore helper.
 */

$file = $_GET['file'] ?? 'welcome.txt';

// The restore directory is one level up from the plugin folder.
// NOTE: no basename(), no realpath(), no allowlist.
readfile(__DIR__ . '/' . $file);
`

const backupReadme = `Corner Backup 0.3 — export manifest
2023-11-12 23:58

corner-2023-11-12.zip   (corrupted, 0 bytes)
wp-config.php.bak       (moved above the web root)

The plugin download endpoint still trusts the file parameter.
`

// substituteSecrets replaces the placeholders that are deliberately kept out
// of the on-disk sandbox.
func substituteSecrets(s string) string {
	for i := 1; i <= 3; i++ {
		s = strings.ReplaceAll(s, fmt.Sprintf("{{FLAG:%d}}", i), chapters.Flag(i))
	}
	s = strings.ReplaceAll(s, "{{DEPLOY_KEY}}", chapters.DeployKey())
	return s
}

func (a *App) substituteSecrets(s string) string {
	return strings.ReplaceAll(substituteSecrets(s), "{{SITE_URL}}", a.cfg.BaseURL)
}
