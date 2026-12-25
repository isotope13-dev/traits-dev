package c2

import (
	"fmt"
	"net/http"
)

func start(mux *http.ServeMux) {
	mux.HandleFunc("/check_in", handleCheckIn)
	mux.HandleFunc("/tasks", handleTasks)
	mux.HandleFunc("/result", handleResult)
}

func checkImplantToken(r *http.Request) bool {
	got := r.Header.Get("X-Implant-Token")
	return got != ""
}

func disguisedReject(w http.ResponseWriter) {
	w.WriteHeader(http.StatusNotFound)
	_, _ = fmt.Fprint(w, "<html><body><h1>404 Not Found</h1></body></html>")
}

func handleCheckIn(w http.ResponseWriter, r *http.Request) {
	if !checkImplantToken(r) {
		disguisedReject(w)
	}
}
func handleTasks(w http.ResponseWriter, r *http.Request)  {}
func handleResult(w http.ResponseWriter, r *http.Request) {}
