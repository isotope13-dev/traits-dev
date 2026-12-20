package client
import "net/http"
func authorize(req *http.Request) {
 req.Header.Set("Authorization", "Bearer Q7u8x9CredentialValue")
}
