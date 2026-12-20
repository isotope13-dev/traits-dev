package desktop
import "golang.org/x/sys/windows"
var desktop = windows.NewLazySystemDLL("user32.dll").NewProc("OpenDesktopW")
