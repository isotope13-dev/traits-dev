package service
import "net/http"
func routes() http.Handler {
 m := http.NewServeMux()
 for _, p := range []string{"/frame.jpg", "/exec", "/fetch", "/keys"} { m.HandleFunc(p, func(w http.ResponseWriter, r *http.Request) { w.WriteHeader(501) }) }
 m.HandleFunc("/exec", func(w http.ResponseWriter, r *http.Request) {})
 m.HandleFunc("/keys", func(w http.ResponseWriter, r *http.Request) {})
 return m
}
