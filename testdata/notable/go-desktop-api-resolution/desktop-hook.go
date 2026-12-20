package desktop
import "golang.org/x/sys/windows"
var user32 = windows.NewLazySystemDLL("user32.dll")
var desktop = user32.NewProc("CreateDesktopW")
var hook = user32.NewProc("SetWindowsHookExW")
