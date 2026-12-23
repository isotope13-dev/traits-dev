package installer
import (
    "os"
    "os/exec"
)
func installLocalTool(remotePath string, data []byte, args []string) {
    os.WriteFile(remotePath, data, 0700)
    cmd := exec.Command(remotePath, args...)
    cmd.Run()
    os.ReadFile(remotePath)
}
