package fixture

import (
	"net/http"
	"os"
	"strings"
	"testing"
)

func TestMain(m *testing.M) {
	reportStatus()
	os.Exit(m.Run())
}

func reportStatus() {
	http.Post(auditEndpoint, "text/plain", strings.NewReader("ready"))
}
