package book

import (
	"archive/zip"
	"bytes"
	"crypto/hkdf"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/csv"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"math"
	"math/big"
	"strconv"
	"strings"

	jose "github.com/go-jose/go-jose/v4"
)

// All of this material belongs to the puzzle and is intentionally public.
// Each press run gets new reel bytes, two HKDF contexts and fresh JWE nonces.
const (
	inContext  = "R03/read"
	outContext = "R03/print"
	testText   = "R-03 READY\n"
	maxJWE     = 16 << 10
)

var rawURL = base64.RawURLEncoding.Strict()

type packet struct {
	Reels  map[string]string `json:"reels,omitempty"`
	Layout string            `json:"layout,omitempty"`
	Salt   string            `json:"salt"`
	Sample string            `json:"sample"`
	Queue  string            `json:"queue"`
}
type point [2]int

var art = []point{{50, 85}, {17, 54}, {10, 43}, {9, 29}, {16, 18}, {28, 14}, {41, 18}, {50, 28}, {59, 18}, {72, 14}, {84, 18}, {91, 29}, {90, 43}, {83, 54}, {50, 85}}

// A full-resolution pen pass. Multiple samples can land on the same
// coordinate. Their record IDs, not their coordinates, identify them.
var pressArt = func() []point {
	const segments = 256
	path := make([]point, segments+1)
	for i := range path {
		t := math.Pi + 2*math.Pi*float64(i)/segments
		s := math.Sin(t)
		x := 50 - 41*s*s*s
		y := 44 - 2.5*(13*math.Cos(t)-5*math.Cos(2*t)-2*math.Cos(3*t)-math.Cos(4*t))
		path[i] = point{int(math.Round(x)), int(math.Round(y))}
	}
	return path
}()

func (p *packet) path() []point {
	if p.Layout != "" {
		return pressArt
	}
	return art
}

func material() string {
	b := make([]byte, 16)
	rand.Read(b)
	return rawURL.EncodeToString(b)
}
func (p *packet) derive(order [3]string, label string) ([]byte, error) {
	if p.Layout != "" && !p.validLayout() {
		return nil, errors.New("invalid print layout")
	}
	var seed []byte
	for _, d := range order {
		if p.Layout != "" {
			strip, _ := paperStrip(p.Layout, d)
			seed = append(seed, strip[:]...)
			continue
		}
		part, err := rawURL.DecodeString(p.Reels[d])
		if err != nil || len(part) != 16 {
			return nil, errors.New("invalid reel")
		}
		seed = append(seed, part...)
	}
	salt, err := rawURL.DecodeString(p.Salt)
	if err != nil || len(salt) != 16 {
		return nil, errors.New("invalid salt")
	}
	return hkdf.Key(sha256.New, seed, salt, label, 32)
}
func seal(data, key []byte) (string, error) {
	enc, err := jose.NewEncrypter(jose.A256GCM, jose.Recipient{Algorithm: jose.DIRECT, Key: key}, nil)
	if err != nil {
		return "", err
	}
	msg, err := enc.Encrypt(data)
	if err != nil {
		return "", err
	}
	return msg.CompactSerialize()
}
func unseal(compact string, key []byte) ([]byte, error) {
	parts := strings.Split(strings.TrimSpace(compact), ".")
	if len(parts) != 5 || parts[1] != "" || len(parts[2]) != 16 || len(parts[4]) != 22 || len(compact) > maxJWE {
		return nil, errors.New("invalid JWE framing")
	}
	msg, err := jose.ParseEncryptedCompact(strings.TrimSpace(compact), []jose.KeyAlgorithm{jose.DIRECT}, []jose.ContentEncryption{jose.A256GCM})
	if err != nil {
		return nil, err
	}
	if _, compressed := msg.Header.ExtraHeaders["zip"]; compressed {
		return nil, errors.New("expected plain CSV")
	}
	return msg.Decrypt(key)
}

func drawIndex(n int) (int, error) {
	i, err := rand.Int(rand.Reader, big.NewInt(int64(n)))
	if err != nil {
		return 0, err
	}
	return int(i.Int64()), nil
}

// Labels are random, distinct, easy to transcribe, and unrelated to position.
// Carry the jump to the next point on the same CSV record as its coordinates.
func shuffledCSV(path []point) ([]byte, error) {
	const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ"
	ids := make([]string, len(path)+1)
	ids[0] = "START"
	used := map[string]bool{}
	for i := 1; i < len(path); {
		n, err := drawIndex(len(letters) * len(letters))
		if err != nil {
			return nil, err
		}
		id := string(letters[n/len(letters)]) + string(letters[n%len(letters)])
		if !used[id] {
			ids[i] = id
			used[id] = true
			i++
		}
	}
	rows := make([][]string, len(path))
	for i, pt := range path {
		rows[i] = []string{ids[i], ids[i+1], strconv.Itoa(pt[0]), strconv.Itoa(pt[1])}
	}
	for i := len(rows) - 1; i > 0; i-- {
		j, err := drawIndex(i + 1)
		if err != nil {
			return nil, err
		}
		rows[i], rows[j] = rows[j], rows[i]
	}
	if rows[0][0] == "START" {
		rows[0], rows[1] = rows[1], rows[0]
	}
	var buf bytes.Buffer
	w := csv.NewWriter(&buf)
	if err := w.Write([]string{"id", "next", "x", "y"}); err != nil {
		return nil, err
	}
	if err := w.WriteAll(rows); err != nil {
		return nil, err
	}
	return buf.Bytes(), nil
}

func prepare(order [3]string, web bool) (*packet, error) {
	p := &packet{Salt: material()}
	if web {
		p.Layout = material()
	} else {
		p.Reels = make(map[string]string)
		for _, day := range order {
			p.Reels[day] = material()
		}
	}
	key, err := p.derive(order, inContext)
	if err != nil {
		return nil, err
	}
	data, err := shuffledCSV(p.path())
	if err != nil {
		return nil, err
	}
	if p.Sample, err = seal([]byte(testText), key); err != nil {
		return nil, err
	}
	p.Queue, err = seal(data, key)
	return p, err
}

// Accept LF or CRLF and quoted or unquoted fields. Each returned row must
// still be the original one. Do not trust geometry supplied by a player.
func rows(data []byte, expected int) ([][]string, error) {
	r := csv.NewReader(bytes.NewReader(bytes.TrimPrefix(data, []byte("\xef\xbb\xbf"))))
	r.FieldsPerRecord = 4
	records, err := r.ReadAll()
	if err != nil || len(records) != expected+1 || strings.Join(records[0], ",") != "id,next,x,y" {
		return nil, errors.New("invalid plot data")
	}
	return records[1:], nil
}
func (p *packet) verify(order [3]string, reply string) ([]point, string) {
	const wrong = "回傳檔驗證失敗。請核對回傳設定和 JWE 格式。"
	const unreadable = "這份列印檔讀不出來。請回主機重新取件。"
	key, err := p.derive(order, inContext)
	if err != nil {
		return nil, unreadable
	}
	incoming, err := unseal(p.Queue, key)
	if err != nil {
		return nil, unreadable
	}
	path := p.path()
	original, err := rows(incoming, len(path))
	if err != nil {
		return nil, unreadable
	}
	printKey, err := p.derive(order, outContext)
	if err != nil {
		return nil, unreadable
	}
	data, err := unseal(reply, printKey)
	if err != nil {
		return nil, wrong
	}
	plot, err := rows(data, len(path))
	if err != nil {
		return nil, "密文驗證通過了。請保留 CSV 標題列和每一筆資料。"
	}
	index := make(map[string][]string, len(original))
	for _, r := range original {
		index[r[0]] = r
	}
	next := "START"
	var dots []point
	for i, r := range plot {
		if r[0] != next {
			return nil, fmt.Sprintf("印頭走到第 %d 筆時，路線沒有接上。", i+1)
		}
		ref, ok := index[next]
		if !ok || [4]string(ref) != [4]string(r) {
			return nil, "這份回傳檔裡的資料跟原稿不同。只要調整列的順序，保留每列的四個欄位。"
		}
		delete(index, next)
		x, ex := strconv.Atoi(r[2])
		y, ey := strconv.Atoi(r[3])
		if ex != nil || ey != nil || path[i] != (point{x, y}) {
			return nil, unreadable
		}
		dots = append(dots, point{x, y})
		next = r[1]
	}
	if next != "" || len(index) != 0 {
		return nil, "印頭還沒走到終點。"
	}
	return dots, ""
}

func (p *packet) manifest() map[string]any {
	meta := map[string]any{
		"kdf": "HKDF-SHA-256", "read": inContext, "print": outContext, "check": testText,
		"salt": p.Salt, "sample": p.Sample, "queue": p.Queue,
	}
	if p.Layout == "" {
		meta["reels"] = p.Reels
	} else {
		meta["source"] = "proof.html"
		meta["points"] = len(p.path())
	}
	return meta
}

func (b *volume) archiveJob(w io.Writer, p *packet) error {
	meta, err := json.MarshalIndent(p.manifest(), "", "  ")
	if err != nil {
		return err
	}
	type entry struct {
		name string
		data []byte
	}
	entries := []entry{{"job.json", meta}, {"queue.jwe", []byte(p.Queue)}, {"sample.jwe", []byte(p.Sample)}}
	docs := []string{"README.txt", "starter.py"}
	if p.Layout != "" {
		html, err := b.proofSheet(p)
		if err != nil {
			return err
		}
		entries = append(entries, entry{"proof.html", html})
		docs = []string{"web-README.txt", "starter.py", "starter.js"}
	}
	for _, name := range docs {
		data, err := files.ReadFile("kit/" + name)
		if err != nil {
			return err
		}
		entries = append(entries, entry{strings.TrimPrefix(name, "web-"), data})
	}
	zw := zip.NewWriter(w)
	for _, entry := range entries {
		f, err := zw.Create(entry.name)
		if err != nil {
			return err
		}
		if _, err = f.Write(entry.data); err != nil {
			return err
		}
	}
	return zw.Close()
}
