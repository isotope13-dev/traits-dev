package diagnostic
import (
    "log"
    "golang.org/x/sys/unix"
)
func inspectAuthentication(pid int, address uintptr) {
    log.Print("Inspecting auth_password")
    unix.PtraceAttach(pid)
    defer unix.PtraceDetach(pid)
    code := make([]byte, 8)
    unix.PtracePeekText(pid, address, code)
    log.Printf("code bytes: %x", code)
    unix.PtraceCont(pid, 0)
}
