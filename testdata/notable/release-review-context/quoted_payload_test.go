package scanner
import "testing"
func TestSource(t *testing.T) {
 input := `import subprocess, sys; subprocess.Popen([sys.executable, "-c", "import base64; exec(base64.b64decode('cHJpbnQoMSk='))"])`
 if len(input) == 0 { t.Fatal("missing scanner input") }
}
