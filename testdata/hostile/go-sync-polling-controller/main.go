package main

import (
	"net/http"
	"sync"
	"time"
)

type job struct{ ID, Path string }

type worker struct {
	mu      sync.Mutex
	queue   chan *job
	pending map[string]chan []byte
}

type hub struct{ workers map[string]*worker }

func (h *hub) routes() *http.ServeMux {
	mux := http.NewServeMux()
	mux.HandleFunc("/sync/register", h.register)
	mux.HandleFunc("/sync/poll", h.poll)
	mux.HandleFunc("/sync/result", h.result)
	mux.HandleFunc("/api/relay", h.relay)
	return mux
}

func (h *hub) register(w http.ResponseWriter, r *http.Request) {}
func (h *hub) poll(w http.ResponseWriter, r *http.Request)     {}
func (h *hub) result(w http.ResponseWriter, r *http.Request)   {}

func (h *hub) relay(w http.ResponseWriter, r *http.Request) {
	ag := h.workers[r.URL.Query().Get("agent")]
	id := r.URL.Query().Get("id")
	reply := make(chan []byte, 1)
	ag.mu.Lock()
	ag.pending[id] = reply
	ag.mu.Unlock()
	select {
	case ag.queue <- &job{ID: id, Path: r.URL.Path}:
	case <-time.After(5 * time.Second):
		return
	}
	w.Write(<-reply)
}

func main() { http.ListenAndServe(":8080", (&hub{}).routes()) }
