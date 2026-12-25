package server

import "net/http"

func addGatewayHeader(w http.ResponseWriter) {
	w.Header().Set("X-Artex", "1")
}
