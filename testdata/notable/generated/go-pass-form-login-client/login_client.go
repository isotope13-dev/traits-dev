package login

import (
	"net/http"
	"net/url"
	"strings"
)

// Login posts a username and password to the sign-in endpoint.
func Login(endpoint, user, password string) (*http.Response, error) {
	form := url.Values{}
	form.Set("user", user)
	form.Set("pass", password)
	req, err := http.NewRequest(http.MethodPost, endpoint, strings.NewReader(form.Encode()))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/x-www-form-urlencoded")
	return http.DefaultClient.Do(req)
}
