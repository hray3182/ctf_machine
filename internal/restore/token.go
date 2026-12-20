package restore

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"errors"
	"strconv"
	"strings"
	"time"
)

// A deliberately weak HS256 JWT: the secret follows a small documented pattern
// ("corner-deploy-" + 4 lowercase hex digits) so players can crack it offline
// from the viewer token, and the verifier also trusts the header's alg (none).

type claims struct {
	Sub  string `json:"sub"`
	Role string `json:"role"`
	Exp  int64  `json:"exp"`
}

var (
	errMissingAuth = errors.New("缺少 Authorization: Bearer <token>。唯讀權杖在 /wp-admin/ 的控制台。")
	errTokenFormat = errors.New("JWT 格式無法解析，請確認各段為 Base64URL 且為合法 JSON。")
	errBadSig      = errors.New("HS256 簽章驗證失敗。")
	errExpired     = errors.New("權杖已過期，請從後台或 /api/internal/status 重新取得。")
)

func seg(v any) string {
	b, _ := json.Marshal(v)
	return base64.RawURLEncoding.EncodeToString(b)
}

func decodeSeg(s string) ([]byte, error) {
	s = strings.TrimRight(strings.TrimSpace(s), "=")
	if b, err := base64.RawURLEncoding.DecodeString(s); err == nil {
		return b, nil
	}
	return base64.RawStdEncoding.DecodeString(s)
}

func signToken(c claims) string {
	head := seg(map[string]string{"alg": "HS256", "typ": "JWT"})
	body := seg(c)
	mac := hmac.New(sha256.New, []byte(apiSecret))
	mac.Write([]byte(head + "." + body))
	return head + "." + body + "." + base64.RawURLEncoding.EncodeToString(mac.Sum(nil))
}

func viewerToken() string {
	return signToken(claims{Sub: adminUser, Role: "viewer", Exp: time.Now().Add(5 * time.Minute).Unix()})
}

func parseToken(auth string) (claims, error) {
	var c claims
	if !strings.HasPrefix(auth, "Bearer ") {
		return c, errMissingAuth
	}
	rawTok := strings.TrimSpace(strings.TrimPrefix(auth, "Bearer "))
	if rawTok == "" {
		return c, errMissingAuth
	}
	parts := strings.Split(rawTok, ".")
	if len(parts) == 2 {
		parts = append(parts, "")
	}
	if len(parts) != 3 {
		return c, errTokenFormat
	}
	var head struct {
		Alg string `json:"alg"`
	}
	raw, err := decodeSeg(parts[0])
	if err != nil || json.Unmarshal(raw, &head) != nil {
		return c, errTokenFormat
	}
	switch strings.ToLower(head.Alg) {
	case "none":
		// The bug: the signature is not recomputed at all.
	case "hs256":
		mac := hmac.New(sha256.New, []byte(apiSecret))
		mac.Write([]byte(parts[0] + "." + parts[1]))
		got, err := decodeSeg(parts[2])
		if err != nil || !hmac.Equal(got, mac.Sum(nil)) {
			return c, errBadSig
		}
	default:
		return c, errors.New("不支援的簽章演算法：" + head.Alg)
	}
	raw, err = decodeSeg(parts[1])
	if err != nil || json.Unmarshal(raw, &c) != nil {
		return c, errTokenFormat
	}
	if c.Exp != 0 && c.Exp < time.Now().Unix() {
		return c, errExpired
	}
	return c, nil
}

// The receipt is a plain text block, kept deterministic for screenshots.
func receiptText() string { return strconv.Itoa(0) }
