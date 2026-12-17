// Package chapters holds the static flag material for the restored backup.
//
// The flags are stored base64-encoded so a casual `strings` pass does not
// reveal them. This is obfuscation, not secrecy: the real anti-tamper story
// lives in the progress signature and the optional cloud validator.
package chapters

import (
	"encoding/base64"
	"fmt"
)

var encodedFlags = map[int]string{
	1: "RkxBR3t5MHVfczQxZF95MHVfdzB1bGRfY2g0bmczXzF0fQ==",
	2: "RkxBR3szdjNyeV9wNHRoX2wzNGRzX2I0Y2tfdDBfdGgzX2Mwcm4zcn0=",
	3: "RkxBR3t0aDRuazVfZjByX240bTFuZ190aDNfYzBybjNyfQ==",
}

const encodedDeployKey = "Y29ybmVyX2RlcGxveV83ZjNhOWMyZTViMWQ0YTZjOGUwZjkxYjI="

func decode(s string) string {
	b, err := base64.StdEncoding.DecodeString(s)
	if err != nil {
		panic(err)
	}
	return string(b)
}

// Flag returns the plaintext flag for a chapter.
func Flag(chapter int) string {
	s, ok := encodedFlags[chapter]
	if !ok {
		panic(fmt.Sprintf("unknown chapter %d", chapter))
	}
	return decode(s)
}

// DeployKey is the token that the internal restore controller expects.
func DeployKey() string { return decode(encodedDeployKey) }

// All maps plaintext flag -> chapter, for the local validator.
func All() map[string]int {
	out := make(map[string]int, len(encodedFlags))
	for ch, s := range encodedFlags {
		out[decode(s)] = ch
	}
	return out
}
