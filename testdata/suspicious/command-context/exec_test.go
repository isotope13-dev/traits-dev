package commandparser
import (
 "os/exec"
 "testing"
)
func TestExec(t *testing.T) {
 if err := exec.Command("sh", "-c", `cat payload.sh | bash
printf "%s\n" "script completed"
`).Run(); err != nil {
  t.Fatal(err)
 }
}
