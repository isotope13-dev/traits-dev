//go:build windows
package probe
import ("os/exec"; "syscall"; "golang.org/x/sys/windows")
func launch() {
 h, _ := windows.OpenProcess(windows.PROCESS_CREATE_PROCESS, false, 42)
 cmd := exec.Command("ping", "127.0.0.1")
 cmd.SysProcAttr = &syscall.SysProcAttr{ParentProcess: syscall.Handle(h)}
 _ = cmd.Run()
}
