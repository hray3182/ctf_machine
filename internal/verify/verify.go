// Package verify contains the swappable flag validator.
//
// The game only depends on Validator. A local implementation ships with the
// exe; a cloud implementation talks to a tiny Google Apps Script endpoint.
package verify

import "context"

// Result tells the caller whether the flag was valid and which chapter it was.
type Result struct {
	OK      bool `json:"ok"`
	Chapter int  `json:"chapter"`
}

// Validator is the one interface the rest of the app knows about.
type Validator interface {
	Validate(ctx context.Context, flag string) (Result, error)
}
