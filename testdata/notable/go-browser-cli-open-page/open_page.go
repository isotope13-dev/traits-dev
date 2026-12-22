package main

import "os/exec"

// openPage opens a URL in the attached browser and leaves cookies alone.
func openPage(url string) error {
	return exec.Command("agent-browser", "--auto-connect", "open", url).Run()
}
