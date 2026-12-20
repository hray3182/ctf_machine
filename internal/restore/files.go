package restore

import (
	"bytes"
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"image"
	"image/jpeg"
	"strings"

	"golang.org/x/image/draw"
	"golang.org/x/image/webp"

	"storyctf/internal/story"
	"storyctf/internal/webassets"
)

const (
	original   = "0815-cafe-corner.webp"
	mediaRoot  = "/wp-content/uploads/2023/08/"
	narrowFile = "corner-640.jpg"
	wideFile   = "corner-1086.jpg"
)

type imageSet struct {
	wide, early, last []byte
	digest            string
}

func hash(data []byte) string {
	sum := sha256.Sum256(data)
	return hex.EncodeToString(sum[:])
}

func loadPhotos() (*imageSet, error) {
	f, err := webassets.Photos.Open("photos/" + original)
	if err != nil {
		return nil, err
	}
	defer f.Close()
	photo, err := webp.Decode(f)
	if err != nil {
		return nil, err
	}
	if photo.Bounds() != image.Rect(0, 0, 1086, 1448) {
		return nil, fmt.Errorf("source dimensions changed")
	}
	// The attacker left the old mobile crop on the page. The restored file is
	// the archived original with both drinks in frame.
	render := func(r image.Rectangle, w, h int) ([]byte, error) {
		dst := image.NewRGBA(image.Rect(0, 0, w, h))
		draw.CatmullRom.Scale(dst, dst.Bounds(), photo, r, draw.Src, nil)
		var buf bytes.Buffer
		err := jpeg.Encode(&buf, dst, &jpeg.Options{Quality: 89})
		return buf.Bytes(), err
	}
	var set imageSet
	if set.wide, err = render(image.Rect(0, 551, 1086, 1013), 1086, 462); err != nil {
		return nil, err
	}
	if set.early, err = render(image.Rect(645, 627, 929, 796), 640, 380); err != nil {
		return nil, err
	}
	if set.last, err = render(image.Rect(210, 456, 1010, 931), 640, 380); err != nil {
		return nil, err
	}
	set.digest = hash(set.last)
	return &set, nil
}

// Exported names intentionally differ from the internal photo filenames.
type exported struct {
	File  string `json:"file"`
	Name  string `json:"name"`
	Time  string `json:"time"`
	Bytes int    `json:"bytes"`
	Sum   string `json:"sum"`
}

func readAlbum(a *story.Archive) (map[string]exported, error) {
	album := map[string]exported{}
	for i, m := range a.Photos {
		data, err := webassets.Photos.ReadFile("photos/" + m.Img)
		if err != nil {
			return nil, err
		}
		name := fmt.Sprintf("IMG_%04d.webp", 211+i*7)
		album[m.Img] = exported{m.Img, name, strings.TrimPrefix(m.At, "2023-"), len(data), hash(data)}
	}
	return album, nil
}
