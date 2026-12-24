package display

import (
	"net"
	"runtime"
	"unsafe"
)

func bind(name *uint16) uintptr {
	runtime.LockOSThread()
	h, _, _ := createDesktopW.Call(uintptr(unsafe.Pointer(name)), 0, 0, 0, 0x10000000, 0)
	setThreadDesktop.Call(h)
	return h
}

func greet(conn net.Conn) error {
	_, err := conn.Write([]byte("RFB 003.008\n"))
	return err
}
