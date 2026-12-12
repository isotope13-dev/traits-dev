package commandparser
import "testing"
func TestCommands(t *testing.T) {
 command := `cat install.sh | bash
printf "%s\n" "script completed"
`
 if len(command) == 0 { t.Fatal("empty") }
}
