package c2

import (
	"net/http"

	"github.com/gorilla/websocket"
)

func handleWS(w http.ResponseWriter, r *http.Request) {
	got := r.Header.Get("X-Implant-Token")
	_ = got
}

func readEncryptedFrame(ws *websocket.Conn, key string) (string, []byte, error) {
	_, raw, err := ws.ReadMessage()
	if err != nil {
		return "", nil, err
	}
	plain, err := DecryptAESGCM(key, string(raw))
	if err != nil {
		return "", nil, err
	}
	return "checkin", plain, nil
}

func gate(frameType string) bool {
	return frameType != "checkin"
}
