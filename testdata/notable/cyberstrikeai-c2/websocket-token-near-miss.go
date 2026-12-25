package chat

import (
	"net/http"

	"github.com/gorilla/websocket"
)

func handleWS(w http.ResponseWriter, r *http.Request) {
	got := r.Header.Get("X-Implant-Token")
	_ = got
	_ = websocket.TextMessage
}
