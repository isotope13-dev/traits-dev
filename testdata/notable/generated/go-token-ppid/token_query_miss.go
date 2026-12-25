package tokeninfo

import "golang.org/x/sys/windows"

func queryOwnToken() error {
	var tok windows.Token
	h, err := windows.GetCurrentProcess()
	if err != nil {
		return err
	}
	return windows.OpenProcessToken(h, windows.TOKEN_QUERY, &tok)
}
