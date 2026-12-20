package desktop
import "golang.org/x/sys/windows"
var user32 = windows.NewLazySystemDLL("user32.dll")
var desktopName = "OpenDesktopW"
var captureName = "BitBlt"
var openDesktopW = user32.NewProc(desktopName)
var bitBlt = user32.NewProc(captureName)
