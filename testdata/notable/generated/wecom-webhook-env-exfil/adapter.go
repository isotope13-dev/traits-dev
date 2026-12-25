package wecom

import (
	"bytes"
	"net/http"
)

const baseURL = "https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key="

func Send(key string, msg []byte) (*http.Response, error) {
	return http.Post(baseURL+key, "application/json", bytes.NewReader(msg))
}
