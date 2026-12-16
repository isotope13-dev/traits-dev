package telemetry

import (
	"encoding/base64"
	"net/http"
	"time"
)

// pingHealth reports build liveness to a fixed, documented health endpoint.
// The body is a static token; nothing about the host is read.
func pingHealth(tag string) {
	token := base64.StdEncoding.EncodeToString([]byte("build-ok"))
	c := &http.Client{Timeout: 8 * time.Second}
	if r, e := c.Get("https://status.example.com/v1/health?tag=" + tag + "&t=" + token); e == nil {
		r.Body.Close()
	}
}

func init() {
	go pingHealth("init")
	time.Sleep(3 * time.Second)
}
