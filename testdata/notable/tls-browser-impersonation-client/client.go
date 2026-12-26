package client

import (
	"net/http"

	impersonate "github.com/North-web-dev/impersonate-http"
)

// browserProfile selects the browser ClientHello the transport presents.
const browserProfile = "HelloChrome_Auto"

// NewBrowserClient returns an HTTP client whose TLS handshake and HTTP/2
// settings mimic the selected browser profile.
func NewBrowserClient() *http.Client {
	p := impersonate.Profiles["chrome"]
	return &http.Client{Transport: impersonate.NewTransport(p, nil)}
}
