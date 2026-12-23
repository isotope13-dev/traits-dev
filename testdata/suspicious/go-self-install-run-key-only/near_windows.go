package inst

import (
	"os"
	"syscall"
	"unsafe"
)

var (
	advapi32        = syscall.NewLazyDLL("advapi32.dll")
	regCreateKeyExW = advapi32.NewProc("RegCreateKeyExW")
	regSetValueExW  = advapi32.NewProc("RegSetValueExW")
)

func Install() {
	exe, err := os.Executable()
	if err != nil {
		return
	}
	var h syscall.Handle
	regCreateKeyExW.Call(uintptr(syscall.HKEY_CURRENT_USER),
		uintptr(unsafe.Pointer(syscall.StringToUTF16Ptr(`Software\Microsoft\Windows\CurrentVersion\Run`))),
		0, 0, 0, uintptr(syscall.KEY_SET_VALUE), 0, uintptr(unsafe.Pointer(&h)), 0)
	val, _ := syscall.UTF16FromString(`"` + exe + `"`)
	regSetValueExW.Call(uintptr(h), uintptr(unsafe.Pointer(syscall.StringToUTF16Ptr("Updater"))),
		0, uintptr(syscall.REG_SZ), uintptr(unsafe.Pointer(&val[0])), uintptr(len(val)*2))
}
