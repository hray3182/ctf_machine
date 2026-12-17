package verify

import (
	"context"
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"time"
)

// Cloud validates a flag against a Google Apps Script web app (doGet).
//
// The script hashes the submitted flag and returns {"ok":true,"chapter":N}.
// The shared secret is a speed bump for scanners, not a security boundary:
// it lives inside the client exe and can be extracted.
type Cloud struct {
	URL    string
	Secret string
	Client *http.Client
}

func NewCloud(rawURL, secret string) *Cloud {
	return &Cloud{
		URL:    rawURL,
		Secret: secret,
		Client: &http.Client{Timeout: 8 * time.Second},
	}
}

func (c *Cloud) Validate(ctx context.Context, flag string) (Result, error) {
	u, err := url.Parse(c.URL)
	if err != nil {
		return Result{}, err
	}
	q := u.Query()
	q.Set("flag", flag)
	q.Set("secret", c.Secret)
	u.RawQuery = q.Encode()

	req, err := http.NewRequestWithContext(ctx, http.MethodGet, u.String(), nil)
	if err != nil {
		return Result{}, err
	}

	resp, err := c.Client.Do(req)
	if err != nil {
		return Result{}, err
	}
	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return Result{}, fmt.Errorf("validator status %s", resp.Status)
	}

	var r Result
	if err := json.NewDecoder(resp.Body).Decode(&r); err != nil {
		return Result{}, err
	}
	return r, nil
}
