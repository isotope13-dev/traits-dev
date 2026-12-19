package main
import "net/http"
func main() {
	http.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
		_ = r.Header.Get("User-Agent")
		w.Write([]byte("ok"))
	})
	http.ListenAndServe(":8080", nil)
}
