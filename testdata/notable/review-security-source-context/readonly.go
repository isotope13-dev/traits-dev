package main
import "golang.org/x/sys/windows"
func protect(p *uint16) { windows.SetFileAttributes(p, windows.FILE_ATTRIBUTE_READONLY|windows.FILE_ATTRIBUTE_SYSTEM) }
