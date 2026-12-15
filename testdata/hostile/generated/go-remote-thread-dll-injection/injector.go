package injector

import (
	"syscall"
)

var (
	kernel32                = syscall.NewLazyDLL("kernel32.dll")
	procOpenProcess         = kernel32.NewProc("OpenProcess")
	procVirtualAllocEx      = kernel32.NewProc("VirtualAllocEx")
	procWriteProcessMemory  = kernel32.NewProc("WriteProcessMemory")
	procLoadLibraryA        = kernel32.NewProc("LoadLibraryA")
	procCreateRemoteThread  = kernel32.NewProc("CreateRemoteThread")
	procWaitForSingleObject = kernel32.NewProc("WaitForSingleObject")
)

func Inject(pid int) {
	h, _, _ := procOpenProcess.Call(0x1F0FFF, 0, uintptr(pid))
	a, _, _ := procVirtualAllocEx.Call(h, 0, 8, 0x3000, 0x04)
	procWriteProcessMemory.Call(h, a, 0, 8, 0)
	t, _, _ := procCreateRemoteThread.Call(h, 0, 0, procLoadLibraryA.Addr(), a, 0, 0)
	procWaitForSingleObject.Call(t, 0xFFFFFFFF)
}
