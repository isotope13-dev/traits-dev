package arena

import (
	"syscall"
	"unsafe"
)

// Makes a guard page unreadable with the raw call; nothing becomes executable.
func protectGuard(page []byte) error {
	_, _, errno := syscall.RawSyscall(syscall.SYS_MPROTECT,
		uintptr(unsafe.Pointer(&page[0])), uintptr(len(page)), syscall.PROT_NONE)
	if errno != 0 {
		return errno
	}
	return nil
}
