package server
import "net/http"
func (s *Server) c2ExecAPI(w http.ResponseWriter, r *http.Request) {
	taskID, err := c2Client().EnqueueTask(r.Context(), "sess", "exec", map[string]any{"cmd": "id"})
	_, _ = taskID, err
	_ = "/clients/" + "sess" + "/tasks"
}
