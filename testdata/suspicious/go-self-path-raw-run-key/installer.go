package main

import (
	"os"
	"syscall"
	"unsafe"
)

var (
	advapi32       = syscall.NewLazyDLL("advapi32.dll")
	regSetValueExW = advapi32.NewProc("RegSetValueExW")
)

// register writes this executable under the per-user Run key.
func register() {
	exe, _ := os.Executable()
	var h syscall.Handle
	syscall.RegCreateKeyEx(syscall.HKEY_CURRENT_USER,
		syscall.StringToUTF16Ptr(`Software\Microsoft\Windows\CurrentVersion\Run`),
		0, nil, 0, syscall.KEY_SET_VALUE, nil, &h, nil)
	data, _ := syscall.UTF16FromString(exe)
	regSetValueExW.Call(uintptr(h), uintptr(unsafe.Pointer(syscall.StringToUTF16Ptr("Example"))),
		0, 1, uintptr(unsafe.Pointer(&data[0])), uintptr(len(data)*2))
}

func main() { register() }
