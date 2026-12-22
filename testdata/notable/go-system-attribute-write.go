//go:build windows

package fixture

import "golang.org/x/sys/windows"

func hideSystem(p string) {
	u, err := windows.UTF16PtrFromString(p)
	if err != nil {
		return
	}
	if a, err := windows.GetFileAttributes(u); err == nil {
		windows.SetFileAttributes(u, a|windows.FILE_ATTRIBUTE_SYSTEM)
	}
}
