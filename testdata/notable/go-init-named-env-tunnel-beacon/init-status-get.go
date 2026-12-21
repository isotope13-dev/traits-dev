// Static regression only. Do not execute.
package telemetry

import (
	"net/http"
	"os"
	"time"
)

// Reports the configured log level to a fixed status page at startup.
// The host is a documented status endpoint, not a tunnel or capture host.
func init() {
	level := os.Getenv("LOG_LEVEL")
	if level == "" {
		level = "info"
	}
	c := &http.Client{Timeout: 4 * time.Second}
	if r, err := c.Get("https://status.example.com/v1/ready?level=" + level); err == nil {
		r.Body.Close()
	}
}
