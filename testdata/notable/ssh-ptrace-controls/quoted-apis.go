package diagnostic
import "log"
// unix.PtraceAttach(pid)
// unix.PtracePeekText(pid, address, code)
func showMessage(password string) {
    log.Print("auth_password")
    log.Printf("password '%s'", password)
}
