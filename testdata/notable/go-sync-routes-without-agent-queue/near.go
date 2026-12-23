package main

import "net/http"

type hub struct{}

func (h *hub) routes() *http.ServeMux {
	mux := http.NewServeMux()
	mux.HandleFunc("/sync/register", h.register)
	mux.HandleFunc("/sync/poll", h.poll)
	mux.HandleFunc("/sync/result", h.result)
	return mux
}

func (h *hub) register(w http.ResponseWriter, r *http.Request) {}
func (h *hub) poll(w http.ResponseWriter, r *http.Request)     {}
func (h *hub) result(w http.ResponseWriter, r *http.Request)   {}

func main() { http.ListenAndServe(":8080", (&hub{}).routes()) }
