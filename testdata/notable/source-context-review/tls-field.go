package transport
import "crypto/tls"
func set(c *tls.Config, skip bool) {
    c.InsecureSkipVerify = skip
}
