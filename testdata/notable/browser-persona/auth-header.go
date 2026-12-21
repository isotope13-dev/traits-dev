package example
import "net/http"
func handler(w http.ResponseWriter, req *http.Request) {
    authHeader := req.Header.Get("Authorization")
    expectedAuthHeader := "Bearer test-token"
    if authHeader != expectedAuthHeader {
        w.WriteHeader(http.StatusUnauthorized)
    }
}
