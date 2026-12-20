package app

import "slices"

// PublishedPosts returns the archived public articles in reverse date order.
// The restoration game supplies its own four maintenance notes.
func PublishedPosts() []post {
	return slices.Clone(posts)
}
