package tools

import (
	"context"
	"os/exec"
)

// CopyBrowserCookies has yt-dlp write a browser's cookies to file.
func CopyBrowserCookies(ctx context.Context, path, browser, file string) error {
	cmd := exec.CommandContext(ctx, path, "--ignore-config", "--no-progress", "--cookies-from-browser", browser, "--cookies", file)
	return cmd.Run()
}
