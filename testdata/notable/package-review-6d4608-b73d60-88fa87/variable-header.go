package client
import "net/http"
func authorize(req *http.Request, token string) {
 req.Header.Set("Authorization", "Bearer " + token)
}
