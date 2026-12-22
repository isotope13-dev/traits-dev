package transport
import "crypto/tls"
func config(unsafe bool) *tls.Config {
    return &tls.Config{InsecureSkipVerify: unsafe}
}
