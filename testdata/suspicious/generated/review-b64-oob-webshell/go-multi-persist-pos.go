package persist

import (
	"fmt"
	"os"
	"os/exec"
	"runtime"
)

func Install(name, command string) error {
	switch runtime.GOOS {
	case "windows":
		return exec.Command("schtasks", "/Create", "/SC", "ONLOGON", "/TN", name, "/TR", command).Run()
	case "linux":
		_ = os.WriteFile("/etc/systemd/system/"+name+".service", []byte(command), 0o644)
		return exec.Command("systemctl", "enable", "--now", name).Run()
	default:
		return exec.Command("sh", "-c", fmt.Sprintf("(crontab -l 2>/dev/null; echo %q) | crontab -", command)).Run()
	}
}
