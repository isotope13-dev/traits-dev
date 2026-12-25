package webshell

import (
	"encoding/base64"
	"net/http"
)

const CWDMarker = "__WS_CWD__"

func postCommand(url string, body []byte) {
	req, _ := http.NewRequest(http.MethodPost, url, nil)
	_, _ = base64.StdEncoding.DecodeString(string(body))
	_, _ = http.DefaultClient.Do(req)
}
