//go:build windows

package main

import "syscall"

// clearReadOnly resets a file to normal attributes after an edit.
func clearReadOnly(path string) error {
	p, err := syscall.UTF16PtrFromString(path)
	if err != nil {
		return err
	}
	return syscall.SetFileAttributes(p, syscall.FILE_ATTRIBUTE_NORMAL)
}
