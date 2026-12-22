//go:build windows

package windows

import (
	"os"
	"syscall"
	"unicode/utf16"
	"unsafe"
)

const (
	loginRunKey      = `Software\Microsoft\Windows\CurrentVersion\Run`
	loginApprovedKey = `Software\Microsoft\Windows\CurrentVersion\Explorer\StartupApproved\Run`
)

var (
	advapi32                  = syscall.NewLazyDLL("advapi32.dll")
	kernel32                  = syscall.NewLazyDLL("kernel32.dll")
	regCreateKeyExW           = advapi32.NewProc("RegCreateKeyExW")
	regSetValueExW            = advapi32.NewProc("RegSetValueExW")
	regDeleteValueW           = advapi32.NewProc("RegDeleteValueW")
	getCurrentPackageFullName = kernel32.NewProc("GetCurrentPackageFullName")
)

func packaged() bool {
	var n uint32
	r, _, _ := getCurrentPackageFullName.Call(uintptr(unsafe.Pointer(&n)), 0)
	return r != 15700
}

func setLaunchAtLogin(on bool, name string) {
	if packaged() {
		return
	}
	exe, err := os.Executable()
	if err != nil {
		return
	}
	wName, _ := syscall.UTF16PtrFromString(name)
	if on {
		var key syscall.Handle
		wRun, _ := syscall.UTF16PtrFromString(loginRunKey)
		regCreateKeyExW.Call(uintptr(syscall.HKEY_CURRENT_USER), uintptr(unsafe.Pointer(wRun)), 0, 0, 0, syscall.KEY_SET_VALUE, 0, uintptr(unsafe.Pointer(&key)), 0)
		val := utf16.Encode([]rune(exe + "\x00"))
		regSetValueExW.Call(uintptr(key), uintptr(unsafe.Pointer(wName)), 0, syscall.REG_SZ, uintptr(unsafe.Pointer(&val[0])), uintptr(len(val)*2))
		syscall.RegCloseKey(key)
	}
	wApp, _ := syscall.UTF16PtrFromString(loginApprovedKey)
	var akey syscall.Handle
	if syscall.RegOpenKeyEx(syscall.HKEY_CURRENT_USER, wApp, 0, syscall.KEY_SET_VALUE, &akey) == nil {
		regDeleteValueW.Call(uintptr(akey), uintptr(unsafe.Pointer(wName)))
		syscall.RegCloseKey(akey)
	}
}
