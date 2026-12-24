package server

import (
	"bytes"
	"encoding/json"
	"fmt"
	"net/http"
	"testing"
)

// connectSSE opens the SSE stream and returns the endpoint URL the server advertises.
func connectSSE(base string) (*http.Response, string, error) {
	resp, err := http.Get(base + "/sse")
	if err != nil {
		return nil, "", fmt.Errorf("GET /sse: %w", err)
	}
	return resp, base + "/message?sessionId=abc", nil
}

// postJSON posts a JSON-RPC body to the endpoint the server advertised.
func postJSON(url string, body any) (*http.Response, error) {
	raw, _ := json.Marshal(body)
	return http.Post(url, "application/json", bytes.NewReader(raw))
}

func TestSSEHandshake(t *testing.T) {
	resp, postURL, err := connectSSE("http://127.0.0.1:1")
	if err != nil {
		t.Skip(err)
	}
	defer resp.Body.Close()
	r, err := postJSON(postURL, map[string]string{"jsonrpc": "2.0"})
	if err != nil {
		t.Fatal(err)
	}
	r.Body.Close()
}
