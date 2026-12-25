package client

import "net/http"

// The gateway replaces the label with the caller's own token.
func authorize(req *http.Request) {
	req.Header.Set("Authorization", "Bearer build-status-reader")
}
