package desk

import (
	"encoding/hex"
	"syscall"
)

var (
	user32 = syscall.NewLazyDLL("user32.dll")
	gdi32  = syscall.NewLazyDLL("gdi32.dll")

	createDesktopW = user32.NewProc("CreateDesktopW")
	setWindowsHookExW = user32.NewProc("SetWindowsHookExW")
	bitBlt = gdi32.NewProc("BitBlt")
	getDC = user32.NewProc("GetDC")
)
