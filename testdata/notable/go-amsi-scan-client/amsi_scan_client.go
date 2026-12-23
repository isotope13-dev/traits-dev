package scanner

import (
	"unsafe"

	"golang.org/x/sys/windows"
)

// Scan submits a buffer to the installed antimalware provider.
func Scan(ctx, session uintptr, buf []byte) (uint32, error) {
	amsiDLL := windows.NewLazyDLL("amsi.dll")
	scan := amsiDLL.NewProc("AmsiScanBuffer")
	var result uint32
	hr, _, _ := scan.Call(ctx, uintptr(unsafe.Pointer(&buf[0])), uintptr(len(buf)), 0, session, uintptr(unsafe.Pointer(&result)))
	if hr != 0 {
		return 0, windows.Errno(hr)
	}
	return result, nil
}
