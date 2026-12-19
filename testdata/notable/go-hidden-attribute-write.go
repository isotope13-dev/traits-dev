//go:build windows

package fixture

import win "golang.org/x/sys/windows"

// Aliased import and a nested call as the first argument: still one
// SetFileAttributes write carrying FILE_ATTRIBUTE_HIDDEN.
func hideStaging(p string) {
	u, err := win.UTF16PtrFromString(p)
	if err != nil {
		return
	}
	if a, err := win.GetFileAttributes(u); err == nil {
		win.SetFileAttributes(u, a|win.FILE_ATTRIBUTE_HIDDEN)
	}
}
