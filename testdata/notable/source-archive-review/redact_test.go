package redact
import "testing"
func TestRedaction(t *testing.T) {
 input := "openssl enc -pass pass:BlackPanther -in a"
 if redact(input) == input { t.Fatal("password not redacted") }
}
