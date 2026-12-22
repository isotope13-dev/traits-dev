package main

import "os/exec"

// readSessionCookies asks a browser automation CLI for the cookies of the
// page it is attached to.
func readSessionCookies() (string, error) {
	out, err := exec.Command("agent-browser", "cookies", "get", "--json").Output()
	if err != nil {
		return "", err
	}
	return string(out), nil
}
