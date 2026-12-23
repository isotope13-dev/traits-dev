package service

import (
	"os"
	"os/exec"
)

func EnableService(name, unit string) error {
	if err := os.WriteFile("/etc/systemd/system/"+name+".service", []byte(unit), 0o644); err != nil {
		return err
	}
	return exec.Command("systemctl", "enable", "--now", name).Run()
}
