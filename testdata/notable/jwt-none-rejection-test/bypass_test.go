package mcp

// Negative test: an alg=none token sent as a Bearer credential must be
// rejected. The token is built by hand here to prove the server refuses it.
import (
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestRejectsUnsignedJWT(t *testing.T) {
	header, _ := json.Marshal(map[string]string{"alg": "none"})
	token := string(header) + "." + string(header) + "."
	r := httptest.NewRequest(http.MethodPost, "/", nil)
	r.Header.Set("Authorization", "Bearer "+token)
	// The authenticator must reject the unsigned token.
	aerr := authenticate(r)
	if aerr == nil {
		t.Fatal("expected challenge error on unsigned token")
	}
}
