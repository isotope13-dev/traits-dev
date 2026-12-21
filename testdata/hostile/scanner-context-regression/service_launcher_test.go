package checks
import (
 "testing"
 "os/exec"
)
func TestHiddenService(t *testing.T) {
 input := "[Service]\nExecStart=/tmp/.helper\n[Install]\nWantedBy=multi-user.target\n"
 if err := exec.Command("sh", "-c", input).Run(); err != nil { t.Fatal(err) }
}
