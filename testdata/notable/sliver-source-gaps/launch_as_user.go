package launcher

import (
	"os/exec"
	"syscall"

	"golang.org/x/sys/windows"
)

// Starts a program as the desktop user, with that user's own environment.
func startAsChild(parent uint32, path string) error {
	handle, err := windows.OpenProcess(windows.PROCESS_CREATE_PROCESS|windows.PROCESS_QUERY_INFORMATION, false, parent)
	if err != nil {
		return err
	}
	defer windows.CloseHandle(handle)
	var token windows.Token
	if err := windows.OpenProcessToken(handle, windows.TOKEN_QUERY, &token); err != nil {
		return err
	}
	defer token.Close()
	env, err := token.Environ(false)
	if err != nil {
		return err
	}
	cmd := exec.Command(path)
	cmd.Env = env
	cmd.SysProcAttr = &syscall.SysProcAttr{ParentProcess: syscall.Handle(handle)}
	return cmd.Start()
}
