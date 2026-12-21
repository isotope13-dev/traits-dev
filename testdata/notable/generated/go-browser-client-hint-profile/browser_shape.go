package client

import "net/http"

// Sets the browser shape on outgoing requests so the server sees a Chrome
// client, using client-hint header names in lowercase form.
const shapeUserAgent = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36"

func applyBrowserShape(req *http.Request) {
	req.Header.Set("User-Agent", shapeUserAgent)
	req.Header.Set("sec-ch-ua", `"Chromium";v="154", "Google Chrome";v="154"`)
	req.Header.Set("sec-ch-ua-mobile", "?0")
	req.Header.Set("sec-ch-ua-platform", `"Linux"`)
}
