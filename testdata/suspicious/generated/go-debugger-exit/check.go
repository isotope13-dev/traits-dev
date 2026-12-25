package limits
import (
	"os"
	"syscall"
)
func Check() {
	k := syscall.MustLoadDLL("kernel32.dll")
	p := k.MustFindProc("IsDebuggerPresent")
	ret, _, _ := p.Call(0)
	if int32(ret) != 0 {
		os.Exit(1)
	}
}
