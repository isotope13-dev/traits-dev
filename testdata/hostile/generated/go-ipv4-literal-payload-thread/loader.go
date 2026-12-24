//go:build windows

package main

import (
	"fmt"
	"syscall"
	"unsafe"
)

// Synthetic regression fixture: a dotted-quad table decoded by an indexed XOR
// loop and handed to NtCreateThreadEx. The table carries no payload bytes.
var _addrs = []string{
	"198.51.100.1",
	"198.51.100.8",
	"198.51.100.15",
	"198.51.100.22",
	"198.51.100.29",
	"198.51.100.36",
	"198.51.100.43",
	"198.51.100.50",
	"198.51.100.57",
	"198.51.100.64",
	"198.51.100.71",
	"198.51.100.78",
	"198.51.100.85",
	"198.51.100.92",
	"198.51.100.99",
	"198.51.100.106",
	"198.51.100.113",
	"198.51.100.120",
	"198.51.100.127",
	"198.51.100.134",
	"198.51.100.141",
	"198.51.100.148",
	"198.51.100.155",
	"198.51.100.162",
	"198.51.100.169",
	"198.51.100.176",
	"198.51.100.183",
	"198.51.100.190",
	"198.51.100.197",
	"198.51.100.204",
	"198.51.100.211",
	"198.51.100.218",
	"198.51.100.225",
	"198.51.100.232",
	"198.51.100.239",
	"198.51.100.246",
	"198.51.100.3",
	"198.51.100.10",
	"198.51.100.17",
	"198.51.100.24",
}

var _key = []byte{0x11, 0x22, 0x33, 0x44}

var _names = map[uint16]string{0x54: "NtCreateThreadEx"}

func decode(addrs []string, key []byte) []byte {
	var raw []byte
	for _, a := range addrs {
		var v [4]byte
		fmt.Sscanf(a, "%d.%d.%d.%d", &v[0], &v[1], &v[2], &v[3])
		raw = append(raw, v[:]...)
	}
	for i := range raw {
		raw[i] = raw[i] ^ key[i%len(key)]
	}
	return raw
}

func start(buf []byte) {
	ntdll := syscall.NewLazyDLL("ntdll.dll")
	p := ntdll.NewProc(_names[0x54])
	_ = unsafe.Pointer(&buf[0])
	p.Call()
}

func main() {
	start(decode(_addrs, _key))
}
