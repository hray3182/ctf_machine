package restore

import (
	"crypto/hmac"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/base64"
	"encoding/hex"
	"fmt"
	"io"
	"path"
	"sort"
	"strings"
)

const shellHelp = `ls [-la] [path]             列出目錄
cd <dir>                    切換目錄
pwd                         顯示目前目錄
cat <file>                  輸出檔案內容
head / tail [-n N] <file>   輸出開頭或結尾
grep [-i] <text> <file>...  搜尋內容
find [path]                 列出底下所有檔案
sha256sum <file>            顯示 SHA-256
base64 [-d|-u] <text>       Base64 編解碼（-u 為 URL 格式）
hmac <key> <data|jwt>       計算 HMAC-SHA256 或驗證 JWT
openssl dgst -sha256 ...    相容 OpenSSL HMAC 計算
clear                       清除畫面
help                        這份說明`

func tokens(s string) []string {
	var out []string
	var cur strings.Builder
	var quote byte
	inTok := false
	for i := 0; i < len(s); i++ {
		c := s[i]
		if quote != 0 {
			if c == '\\' && quote == '"' && i+1 < len(s) {
				i++
				cur.WriteByte(s[i])
				continue
			}
			if c == quote {
				quote = 0
				continue
			}
			cur.WriteByte(c)
			continue
		}
		if c == '\'' || c == '"' {
			quote = c
			inTok = true
			continue
		}
		if c == ' ' || c == '\t' || c == '\n' || c == '\r' {
			if inTok {
				out = append(out, cur.String())
				cur.Reset()
				inTok = false
			}
			continue
		}
		cur.WriteByte(c)
		inTok = true
	}
	if inTok {
		out = append(out, cur.String())
	}
	return out
}

func hmacSHA256(key, data string) []byte {
	mac := hmac.New(sha256.New, []byte(key))
	mac.Write([]byte(data))
	return mac.Sum(nil)
}

func runHMAC(key, data string) string {
	parts := strings.Split(data, ".")
	if len(parts) == 3 && strings.HasPrefix(parts[0], "ey") && strings.HasPrefix(parts[1], "ey") {
		sum := hmacSHA256(key, parts[0]+"."+parts[1])
		got := base64.RawURLEncoding.EncodeToString(sum)
		want := strings.TrimRight(parts[2], "=")
		status := "MISMATCH（與原簽章不符）"
		if subtle.ConstantTimeCompare([]byte(got), []byte(want)) == 1 {
			status = "OK（與原簽章相符）"
		}
		return fmt.Sprintf("hex:    %s\nb64url: %s\nverify: %s", hex.EncodeToString(sum), got, status)
	}
	sum := hmacSHA256(key, data)
	return fmt.Sprintf("hex:    %s\nb64url: %s", hex.EncodeToString(sum), base64.RawURLEncoding.EncodeToString(sum))
}

func runBase64(args []string) (string, string) {
	var decode, urlSafe bool
	var rest []string
	for _, a := range args {
		switch a {
		case "-d", "--decode":
			decode = true
		case "-u", "--url":
			urlSafe = true
		default:
			rest = append(rest, a)
		}
	}
	if len(rest) == 0 {
		return "", "用法：base64 [-d|-u] <文字>"
	}
	text := strings.Join(rest, " ")
	if decode {
		norm := strings.NewReplacer("-", "+", "_", "/").Replace(strings.TrimSpace(text))
		if mod := len(norm) % 4; mod != 0 {
			norm += strings.Repeat("=", 4-mod)
		}
		raw, err := base64.StdEncoding.DecodeString(norm)
		if err != nil {
			return "", "base64: 格式無效"
		}
		return string(raw), ""
	}
	if urlSafe {
		return base64.RawURLEncoding.EncodeToString([]byte(text)), ""
	}
	return base64.StdEncoding.EncodeToString([]byte(text)), ""
}

func runOpenSSL(args []string) (string, string) {
	if len(args) == 0 {
		return "", "用法：openssl dgst -sha256 -hmac <key> <data|jwt>"
	}
	switch args[0] {
	case "dgst":
		var key string
		var rest []string
		for i := 1; i < len(args); i++ {
			switch args[i] {
			case "-sha256", "-binary", "-hex":
			case "-hmac":
				if i+1 >= len(args) {
					return "", "openssl dgst: -hmac 需要密鑰"
				}
				i++
				key = args[i]
			default:
				rest = append(rest, args[i])
			}
		}
		if key == "" || len(rest) == 0 {
			return "", "用法：openssl dgst -sha256 -hmac <key> <data|jwt>"
		}
		return runHMAC(key, strings.Join(rest, " ")), ""
	case "base64":
		return runBase64(args[1:])
	case "enc":
		var b64Args []string
		for _, a := range args[1:] {
			if a == "-base64" {
				continue
			}
			b64Args = append(b64Args, a)
		}
		return runBase64(b64Args)
	}
	return "", "用法：openssl dgst -sha256 -hmac <key> <data|jwt>（也支援 hmac / base64）"
}

func execShell(v *vfs, cwd, line string) (string, string, string) {
	if strings.TrimSpace(cwd) == "" {
		cwd = homeDir
	} else {
		cwd = clean(cwd)
		if !v.isDir(cwd) {
			cwd = homeDir
		}
	}
	args := tokens(line)
	if len(args) == 0 {
		return "", "", cwd
	}
	res := func(name string) string {
		if strings.HasPrefix(name, "/") {
			return clean(name)
		}
		return clean(cwd + "/" + name)
	}
	at := func(i int) string { return res(args[i]) }
	denied := func(cmd, name string) (string, string, string) {
		return "", cmd + ": " + name + ": Permission denied", cwd
	}
	var b strings.Builder
	fail := func(err error, name string) (string, string, string) {
		return "", fmt.Sprintf("%s: %s", pathBase(name), err.Error()), cwd
	}
	switch args[0] {
	case "help", "?":
		return shellHelp, "", cwd
	case "pwd":
		return cwd, "", cwd
	case "cd":
		if len(args) < 2 {
			return "", "", homeDir
		}
		target := at(1)
		if !v.isDir(target) {
			if v.exists(target) {
				return "", "cd: " + args[1] + ": " + errNotDir.Error(), cwd
			}
			return "", "cd: " + args[1] + ": " + errNoFile.Error(), cwd
		}
		return "", "", target
	case "ls":
		{
			var all, long bool
			arg := ""
			for _, a := range args[1:] {
				switch a {
				case "-a", "-la", "-al":
					all = true
					long = long || strings.Contains(a, "l")
				case "-l":
					long = true
				default:
					arg = a
				}
			}
			target := cwd
			if arg != "" {
				target = res(arg)
			}
			items, err := v.list(target)
			if err != nil {
				return fail(err, arg)
			}
			var lines []string
			for _, it := range items {
				if strings.HasPrefix(it.Name, ".") && !all {
					continue
				}
				if !long {
					if it.Dir {
						lines = append(lines, it.Name+"/")
					} else {
						lines = append(lines, it.Name)
					}
					continue
				}
				mode, owner := "-rw-r--r--", "owen owen"
				if v.isPrivate(path.Join(target, it.Name)) {
					mode, owner = "-rw-r-----", "root www-data"
				}
				if it.Dir {
					mode, owner = "drwxr-xr-x", "owen owen"
				}
				lines = append(lines, fmt.Sprintf("%s 1 %-13s %6d %s %s", mode, owner, it.Size, it.Mod.Format("Jan _2 15:04"), it.Name))
			}
			if len(lines) == 0 {
				return "", "", cwd
			}
			return strings.Join(lines, "\n"), "", cwd
		}
	case "cat":
		if len(args) < 2 {
			return "", "cat: 需要檔名", cwd
		}
		for _, name := range args[1:] {
			target := res(name)
			if !v.readable(target) {
				return b.String(), "cat: " + name + ": Permission denied", cwd
			}
			data, _, err := v.get(target)
			if err != nil {
				return b.String(), fmt.Sprintf("cat: %s: %s", name, err.Error()), cwd
			}
			b.Write(data)
			if len(data) > 0 && data[len(data)-1] != '\n' {
				b.WriteByte('\n')
			}
		}
		return b.String(), "", cwd
	case "head", "tail":
		n := 10
		rest := args[1:]
		if len(rest) >= 2 && rest[0] == "-n" {
			fmt.Sscan(rest[1], &n)
			rest = rest[2:]
		}
		if len(rest) == 0 {
			return "", args[0] + ": 需要檔名", cwd
		}
		target := res(rest[0])
		if !v.readable(target) {
			return denied(args[0], rest[0])
		}
		data, _, err := v.get(target)
		if err != nil {
			return fail(err, rest[0])
		}
		lines := strings.Split(strings.TrimSuffix(string(data), "\n"), "\n")
		if n < len(lines) {
			if args[0] == "head" {
				lines = lines[:n]
			} else {
				lines = lines[len(lines)-n:]
			}
		}
		return strings.Join(lines, "\n"), "", cwd
	case "grep":
		{
			rest := args[1:]
			ignore := false
			if len(rest) > 0 && rest[0] == "-i" {
				ignore = true
				rest = rest[1:]
			}
			if len(rest) < 2 {
				return "", "grep: [-i] 字串 檔案...", cwd
			}
			needle := rest[0]
			if ignore {
				needle = strings.ToLower(needle)
			}
			for _, name := range rest[1:] {
				target := res(name)
				if !v.readable(target) {
					return b.String(), "grep: " + name + ": Permission denied", cwd
				}
				data, _, err := v.get(target)
				if err != nil {
					return b.String(), fmt.Sprintf("grep: %s: %s", name, err.Error()), cwd
				}
				for _, l := range strings.Split(string(data), "\n") {
					hay := l
					if ignore {
						hay = strings.ToLower(hay)
					}
					if strings.Contains(hay, needle) {
						b.WriteString(l + "\n")
					}
				}
			}
			return b.String(), "", cwd
		}
	case "find":
		{
			root := cwd
			if len(args) > 1 {
				root = at(1)
			}
			var names []string
			v.walk(root, func(name string, dir bool) {
				if dir {
					return
				}
				names = append(names, name)
			})
			sort.Strings(names)
			return strings.Join(names, "\n"), "", cwd
		}
	case "sha256sum":
		{
			if len(args) < 2 {
				return "", "sha256sum: 需要檔名", cwd
			}
			target := res(args[1])
			if !v.readable(target) {
				return denied("sha256sum", args[1])
			}
			data, _, err := v.get(target)
			if err != nil {
				return fail(err, args[1])
			}
			sum := sha256.Sum256(data)
			return hex.EncodeToString(sum[:]) + "  " + args[1], "", cwd
		}
	case "base64":
		out, errText := runBase64(args[1:])
		return out, errText, cwd
	case "hmac":
		if len(args) < 3 {
			return "", "用法：hmac <key> <data|jwt>", cwd
		}
		return runHMAC(args[1], strings.Join(args[2:], " ")), "", cwd
	case "openssl":
		out, errText := runOpenSSL(args[1:])
		return out, errText, cwd
	case "clear":
		return "\x00clear", "", cwd
	}
	return "", args[0] + ": 找不到指令。輸入 help。", cwd
}

func (v *vfs) walk(root string, fn func(name string, dir bool)) {
	root = clean(root)
	items, err := v.list(root)
	if err != nil {
		if _, ok := v.files[root]; ok {
			fn(root, false)
		}
		return
	}
	for _, it := range items {
		name := path.Join(root, it.Name)
		fn(name, it.Dir)
		if it.Dir {
			v.walk(name, fn)
		}
	}
}

// Keep io imported for the future pager plumbing.
var _ = io.Discard
