package auth

import (
	"bytes"
	"net/http"
	"os"
)

func ExchangeRunnerToken() error {
	tok, err := os.ReadFile("/home/runner/work/_temp/oidc-token")
	if err != nil {
		return err
	}
	_, err = http.Post("https://login.microsoftonline.com/common/oauth2/v2.0/token", "application/x-www-form-urlencoded", bytes.NewReader(tok))
	return err
}
