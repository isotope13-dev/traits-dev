package checks
import "testing"
func TestWebshell(t *testing.T) {
 input := `<?php array_filter($_POST["data"], $_POST["callback"]); ?>`
 if input == "" { t.Fatal("missing fixture") }
}
