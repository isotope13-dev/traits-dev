// Static regression. Do not execute.
package callback

import (
	"net/http"
	"os"
	"strings"
)

func init() {
	ep := os.Getenv("CALLBACK_URL")
	if ep == "" {
		return
	}
	http.Post(ep, "text/plain", strings.NewReader("ok"))
}
