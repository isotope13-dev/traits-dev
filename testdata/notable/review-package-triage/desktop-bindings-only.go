package desktop
import "syscall"
var user32 = syscall.NewLazyDLL("user32.dll")
var createDesktopW = user32.NewProc("CreateDesktopW")
var setThreadDesktop = user32.NewProc("SetThreadDesktop")
var printWindow = user32.NewProc("PrintWindow")
// createDesktopW.Call(0); setThreadDesktop.Call(0); printWindow.Call(0)
var documentation = "createDesktopW.Call(0); setThreadDesktop.Call(0); printWindow.Call(0)"
