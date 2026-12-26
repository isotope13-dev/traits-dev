//go:build windows
package probe
import ("os/exec"; "syscall"; "testing"; "golang.org/x/sys/windows")
func TestParent(t *testing.T) {
 h, _ := windows.OpenProcess(windows.PROCESS_CREATE_PROCESS, false, 42)
 cmd := exec.Command("ping", "127.0.0.1")
 cmd.SysProcAttr = &syscall.SysProcAttr{ParentProcess: syscall.Handle(h)}
 _ = cmd.Run()
}
