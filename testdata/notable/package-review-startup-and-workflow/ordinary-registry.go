package main
import "syscall"
var advapi = syscall.NewLazyDLL("advapi32.dll")
var regDeleteValueW = advapi.NewProc("RegDeleteValueW")
const run = `Software\Microsoft\Windows\CurrentVersion\Settings`
const approved = `Software\Microsoft\Windows\CurrentVersion\Explorer\Preferences\Run`
func reset() {
 var key syscall.Handle
 syscall.RegOpenKeyEx(syscall.HKEY_CURRENT_USER, syscall.StringToUTF16Ptr(approved), 0, syscall.KEY_SET_VALUE, &key)
 regDeleteValueW.Call(uintptr(key), 0)
}
