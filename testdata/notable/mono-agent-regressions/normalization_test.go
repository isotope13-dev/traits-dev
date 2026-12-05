package normalize
import "testing"
func TestClean(t *testing.T) {
 input := "pass\u200dword"
 if clean(input) != "password" { t.Fatal("normalization failed") }
}
