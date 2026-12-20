package restore

import (
	"errors"
	"path"
	"sort"
	"strings"
	"time"
)

// The whole job runs against this map. Nothing under /var/www/corner or
// /home/owen exists on the host disk; the seed is rebuilt on every reset.
type vfs struct {
	files map[string]entry
}

type entry struct {
	data    []byte
	mod     time.Time
	private bool // root:www-data 640; the owen shell cannot read it
}

var (
	errNoFile = errors.New("No such file or directory")
	errNotDir = errors.New("Not a directory")
	errIsDir  = errors.New("Is a directory")
)

func newVFS() *vfs { return &vfs{files: map[string]entry{}} }

func clean(p string) string {
	if p == "" {
		return "/"
	}
	if !strings.HasPrefix(p, "/") {
		p = "/" + p
	}
	return path.Clean(p)
}

func (v *vfs) put(name, body string) {
	v.files[clean(name)] = entry{data: []byte(body), mod: seedTime(name)}
}

// putPrivate is for files owned by root and the web group. The simulated SSH
// user can list them but not read them; the PHP endpoints can.
func (v *vfs) putPrivate(name, body string) {
	v.files[clean(name)] = entry{data: []byte(body), mod: seedTime(name), private: true}
}

func (v *vfs) readable(name string) bool {
	e, ok := v.files[clean(name)]
	return !ok || !e.private
}

func (v *vfs) isPrivate(name string) bool {
	e, ok := v.files[clean(name)]
	return ok && e.private
}

// seedTime keeps mtimes stable so listings look like a real host.
func seedTime(name string) time.Time {
	base := time.Date(2023, 11, 12, 21, 40, 0, 0, time.UTC)
	if strings.Contains(name, "corner.env") || strings.Contains(name, "wp-config.php.bak") {
		return base.Add(2*time.Hour + 18*time.Minute)
	}
	return base.Add(-time.Duration(len(name)%90) * time.Minute)
}

func (v *vfs) get(name string) ([]byte, time.Time, error) {
	name = clean(name)
	e, ok := v.files[name]
	if !ok {
		if v.isDir(name) {
			return nil, time.Time{}, errIsDir
		}
		return nil, time.Time{}, errNoFile
	}
	return e.data, e.mod, nil
}

func (v *vfs) isDir(name string) bool {
	name = clean(name)
	if name == "/" {
		return true
	}
	prefix := name + "/"
	for k := range v.files {
		if strings.HasPrefix(k, prefix) {
			return true
		}
	}
	return false
}

func (v *vfs) exists(name string) bool {
	name = clean(name)
	if _, ok := v.files[name]; ok {
		return true
	}
	return v.isDir(name)
}

type listed struct {
	Name string
	Dir  bool
	Size int
	Mod  time.Time
}

func (v *vfs) list(name string) ([]listed, error) {
	name = clean(name)
	if !v.isDir(name) {
		if _, ok := v.files[name]; ok {
			return nil, errNotDir
		}
		return nil, errNoFile
	}
	seen := map[string]bool{}
	var out []listed
	prefix := "/"
	if name != "/" {
		prefix = name + "/"
	}
	for k, e := range v.files {
		if !strings.HasPrefix(k, prefix) || k == name {
			continue
		}
		rest := strings.TrimPrefix(k, prefix)
		dir := false
		if i := strings.IndexByte(rest, '/'); i >= 0 {
			rest = rest[:i]
			dir = true
		}
		if seen[rest] {
			continue
		}
		seen[rest] = true
		out = append(out, listed{Name: rest, Dir: dir, Size: len(e.data), Mod: e.mod})
	}
	sort.Slice(out, func(i, j int) bool {
		if out[i].Dir != out[j].Dir {
			return out[i].Dir
		}
		return out[i].Name < out[j].Name
	})
	return out, nil
}

// resolve applies the jail. Traversal may leave the web root but never /,
// which is the documented boundary of the sandbox.
// Like PHP's "$base . $file": a leading slash does not restart the path.
func (v *vfs) resolve(base, rel string) string {
	return clean(base + "/" + rel)
}

func seed(v *vfs) {
	v.put("/var/www/corner/index.php", `<?php
// Corner — front controller. The database is the source of truth.
require __DIR__ . '/wp-blog-header.php';
`)
	v.putPrivate("/var/www/corner/wp-config.php", `<?php
define( 'DB_NAME', 'corner' );
define( 'DB_USER', 'corner' );
define( 'DB_PASSWORD', 'glK3m9vQ2x' );
define( 'DB_HOST', '127.0.0.1' );

define( 'AUTH_KEY',         'p8!dZq#4rLm2cWv7' );
define( 'SECURE_AUTH_KEY',  'jH3$sT9yBn6uEa1k' );
define( 'LOGGED_IN_KEY',    'fR7%wQ2pXc5zNm4v' );
define( 'NONCE_KEY',        'bV1&kL8sDg3hJt6y' );

$table_prefix = 'wp_';

define( 'WP_DEBUG', false );
define( 'DISALLOW_FILE_EDIT', true );

if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}
require_once ABSPATH . 'wp-settings.php';
`)
	v.putPrivate("/var/www/corner/wp-config.php.bak", `<?php
// 搬主機前的舊設定，先留著。搬完確認沒問題再刪。
define( 'DB_NAME', 'corner' );
define( 'DB_USER', 'corner' );
define( 'DB_PASSWORD', 'glK3m9vQ2x' );
define( 'DB_HOST', '127.0.0.1' );

// 內部還原 API（/api/internal/）。只有自己家的 cron 跟腳本會打。
// 簽章用 HS256，密鑰格式為 corner-deploy-<4位小寫十六進位>（0000-ffff）。
// 正式值改放環境變數，這裡先留佔位符。
define( 'CORNER_API_SECRET', 'corner-deploy-xxxx' );
define( 'CORNER_API_ROLE', 'deployer' );
`)
	v.put("/var/www/corner/wp-content/plugins/corner-backup/readme.txt", `=== Corner Backup ===
Contributors: owen
Requires at least: 6.2
Tested up to: 6.4
Stable tag: 0.3

每天把資料庫與媒體庫壓到 /var/www/corner/backups/，後台只留下載連結。

== Changelog ==
= 0.3 =
* 資料庫與媒體庫拆成兩支排程
* 後台可直接下載指定檔名

= 0.2 =
* 改成只保留七天

== 待辦 ==
* file 參數現在只做一次 str_replace('../')，有空換成 realpath()
* 下載前補 nonce
`)
	v.put("/var/www/corner/wp-content/plugins/corner-backup/download.php", `<?php
/**
 * Plugin Name: Corner Backup
 * Description: 後台備份下載。只給已登入的管理者用。
 * Version: 0.3
 */
require_once ABSPATH . 'wp-admin/admin.php';

$uploads = wp_upload_dir();
$base    = $uploads['basedir'] . '/';
$file    = $_GET['file'] ?? '';

// 擋掉往上跳。只跑一次，省得檔案名稱被吃掉。
$file = str_replace( '../', '', $file );

if ( $file === '' ) {
	wp_die( '缺少 file 參數。' );
}

$target = $base . $file;
if ( ! is_file( $target ) ) {
	wp_die( '找不到備份檔：' . htmlspecialchars( $target ) );
}

header( 'Content-Type: application/octet-stream' );
header( 'Content-Disposition: attachment; filename="' . basename( $target ) . '"' );
readfile( $target );
`)
	v.put("/var/www/corner/wp-content/plugins/corner-backup/uninstall.php", `<?php
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}
// 備份檔不刪，交給主機管理員處理。
`)
	v.put("/var/www/corner/wp-content/uploads/2023/08/README.txt", `原檔在 /home/owen/corner/photos/用這張啦.jpg。1086×462 與 640×380 兩張都是從它裁的。
`)
	v.putPrivate("/var/www/corner/backups/corner-2023-11-12.sql", `-- Corner database dump (11-12 23:59)
-- 僅供還原，內含 wp_options 與 wp_posts。
INSERT INTO wp_options (option_name, option_value) VALUES
('siteurl','http://corner.test'),
('blogname','角落'),
('corner_hero','corner-1086.jpg');
INSERT INTO wp_posts (post_title, post_status) VALUES
('搬上新 VPS，先發一篇測試','publish');
-- ... 其餘 9 篇略
`)
	v.putPrivate("/var/www/corner/backups/corner-2023-11-12.tar.gz", `# tar.gz，媒體庫快照（二進位內容略）
wp-content/uploads/2023/08/corner-1086.jpg
wp-content/uploads/2023/08/corner-640.jpg
`)
	v.putPrivate("/var/www/corner/backups/restore.log", `2023-11-12 23:55:02 media  -> corner-2023-11-12.tar.gz (4.1M)
2023-11-12 23:59:01 db     -> corner-2023-11-12.sql (812K)
2023-11-13 00:01:44 verify -> ok
2023-11-26 03:15:07 media  -> corner-2023-11-26.tar.gz (4.3M)
2023-11-26 03:15:08 db     -> corner-2023-11-26.sql (815K)
2023-11-26 03:16:11 ERROR  restore aborted: wp_options missing
`)
	v.putPrivate("/var/www/corner/backups/corner.env", `# 還原狀態機用的主機環境。搬站時從舊機複製過來，還沒整理。
CORNER_SITE=corner
CORNER_ROLE=deployer
# CORNER_API_SECRET 不寫明文進備份，正式值格式為：
#   corner-deploy-<4位小寫十六進位>（範圍 0000-ffff）
# 本機有控制台吐出的 viewer JWT 就能驗證密鑰是否正確。
CORNER_SNAPSHOT=2023-11-12

# 還原 API 用法：
#   GET  /api/internal/status   帶 Authorization: Bearer <token>
#   POST /api/internal/restore  {"snapshot":"2023-11-12"}
# viewer token 只能在後台看，deployer 才能套用快照。
# 簽章預設 HS256；驗證時直接照 header 的 alg 走，之後再鎖演算法清單。

# STAGE 3: `+flagTraversal+`
`)
	v.put("/var/www/corner/logs/deploy.log", `2023-11-12T23:58:10Z cover published  OK    1086x462
2023-11-12T23:58:20Z post  post-10    OK
2023-11-12T23:58:32Z cover published  OK    640x380
2023-11-12T23:59:11Z feed  rss        OK
2023-11-26T03:14:52Z cover archived   TEST  640x380
2023-11-26T03:15:07Z cover landscape  TEST  1086x462
2023-11-26T03:15:40Z post  home       OK
`)
	v.putPrivate("/etc/nginx/sites-enabled/corner.conf", `server {
    listen 80;
    server_name corner.test 127.0.0.1;

    root /var/www/corner;
    index index.php;

    # 後台改過的入口，舊的 /wp-admin/ 還是會轉過來
    location /corner-admin-2023/ {
        try_files $uri /wp-login.php?$args;
    }

    location /backups/ {
        deny all;          # 只給主機上的腳本讀
    }

    location ~ \.php$ {
        include fastcgi_params;
        fastcgi_pass unix:/run/php/php8.2-fpm.sock;
    }
}
`)
	v.put("/var/log/nginx/access.log", `127.0.0.1 - - [26/Nov/2023:03:02:11 +0800] "GET / HTTP/1.1" 200 21044
127.0.0.1 - - [26/Nov/2023:03:02:15 +0800] "GET /wp-login.php HTTP/1.1" 200 6120
127.0.0.1 - - [26/Nov/2023:03:02:41 +0800] "POST /wp-login.php HTTP/1.1" 302 0
127.0.0.1 - - [26/Nov/2023:03:03:09 +0800] "GET /wp-admin/ HTTP/1.1" 200 30011
127.0.0.1 - - [26/Nov/2023:03:04:02 +0800] "GET /wp-json/wp/v2/users HTTP/1.1" 200 1442
127.0.0.1 - - [26/Nov/2023:03:04:30 +0800] "GET /wp-content/plugins/corner-backup/readme.txt HTTP/1.1" 200 640
127.0.0.1 - - [26/Nov/2023:03:06:12 +0800] "GET /wp-admin/admin.php?page=corner-backup HTTP/1.1" 302 0
`)
	v.put("/var/log/auth.log", `Nov 26 03:02:41 corner sshd[8812]: Accepted password for owen from 203.0.113.44 port 51222
Nov 26 03:03:26 corner sshd[8831]: Failed password for owen from 203.0.113.44 port 51240
Nov 26 03:03:33 corner sshd[8834]: Accepted password for owen from 203.0.113.44 port 51248
Nov 26 03:07:02 corner sudo:     owen : TTY=pts/1 ; PWD=/var/www/corner ; USER=root ; COMMAND=/bin/systemctl restart php8.2-fpm
`)
	v.put("/home/owen/corner/README.txt", `這台是新的小主機，工作目錄 ~/corner。

網站檔案在 /var/www/corner，可以 ls。
設定檔跟備份是 root:www-data 640，這顆帳號讀不到，要看的話請切權限或從服務端處理。

常用：
  ls -l /var/www/corner
  ls /var/www/corner/backups
  tail -n 20 /var/log/nginx/access.log
  grep 404 /var/log/nginx/access.log

站台：本機 HTTP 服務（預設 http://127.0.0.1:18791）
驗 API：在本機 curl，記得帶 -H 'Authorization: Bearer <token>'
備份：/var/www/corner/backups（每天 23:55 媒體、23:59 資料庫）
`)
	v.put("/home/owen/corner/notes.md", `# 搬站健檢清單

- 11/26 凌晨把站搬到新主機，明天切 DNS 前請室友從外面試打一次
- 舊的 /wp-admin/ 與 /wp-login.php 已經在 nginx 擋成 404
- 首頁先掛了維修公告與舊裁圖，等還原 API 測完再切回 11/12 正式版

這輪要測的四項：
1. 從外面盤點站台有沒有漏掉的資訊或入口
2. 後台帳號與密碼夠不夠安全
3. 備份外掛會不會被繞過讀到 /var/www/corner/backups
4. 內部還原 API 的權杖驗證有沒有漏洞

目標快照是 2023-11-12 23:58，還原後首頁應該會換回兩杯咖啡。
`)
	v.put("/home/owen/corner/photos/用這張啦.jpg", `# JPEG 原檔（1086×1448）
# 1086×462 / 640×380 都是從這個檔裁的，看起來在 uploads 底下。
`)
	v.put("/home/owen/.ssh/config", `Host corner
  HostName 127.0.0.1
  User owen
  Port 22
`)
}

const (
	homeDir    = "/home/owen/corner"
	webRoot    = "/var/www/corner"
	uploadDir  = webRoot + "/wp-content/uploads"
	backupDir  = webRoot + "/backups"
	pluginDir  = webRoot + "/wp-content/plugins/corner-backup"
	envFile    = backupDir + "/corner.env"
	configFile = webRoot + "/wp-config.php.bak"
)
