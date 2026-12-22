package checks
import "testing"
func TestCommand(t *testing.T) {
 command := "printf %s cHJpbnRmIG9rCg== | base64 -d > /tmp/task.sh && bash /tmp/task.sh"
 if command == "" { t.Fatal("missing fixture") }
}
