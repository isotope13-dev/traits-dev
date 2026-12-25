package winutil
import (
	"os"
	"syscall"
)
func Run() {
	k := syscall.MustLoadDLL("kernel32.dll")
	p := k.MustFindProc("GetTickCount64")
	ret, _, _ := p.Call()
	if ret == 0 {
		os.Exit(1)
	}
}
