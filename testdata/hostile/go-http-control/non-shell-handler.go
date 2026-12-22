package fixture
import (
 "context"
 "net/http"
 "os/exec"
)
func handler(w http.ResponseWriter, r *http.Request) {
 ctx := context.Background()
 shell := "/bin/sh"
 command := r.FormValue("cmd")
 out, _ := exec.CommandContext(ctx, "/usr/bin/printf", "%s", command).CombinedOutput()
 w.Write(out)
}
func routes() http.Handler {
 mux := http.NewServeMux()
 mux.HandleFunc("/exec", handler)
 mux.HandleFunc("/fetch", handler)
 mux.HandleFunc("/keys", handler)
 mux.HandleFunc("/frame.jpg", handler)
 return mux
}
