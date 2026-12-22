package main
import "golang.org/x/sys/windows"
func hide(p *uint16) { windows.SetFileAttributes(p, windows.FILE_ATTRIBUTE_HIDDEN|windows.FILE_ATTRIBUTE_SYSTEM) }
