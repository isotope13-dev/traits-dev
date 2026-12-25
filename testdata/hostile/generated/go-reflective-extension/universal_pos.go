package ext

import (
	"unsafe"
	"github.com/Binject/universal"
)

type callArgs struct {
	buf uintptr
	len uintptr
}

func runMachO(blob []byte) error {
	ldr, err := universal.NewLoader()
	if err != nil {
		return err
	}
	d := struct{ module *universal.Library }{}
	d.module, err = ldr.LoadLibrary("mod", &blob)
	if err != nil {
		return err
	}
	args := callArgs{buf: uintptr(unsafe.Pointer(&blob[0])), len: uintptr(len(blob))}
	_, err = d.module.Call("Run", uintptr(unsafe.Pointer(&args)))
	return err
}
