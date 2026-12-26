package main

import (
	"os/exec"
	"strings"
)

func githubToken() string {
	cmd := exec.Command("git", "credential", "fill")
	cmd.Stdin = strings.NewReader("protocol=https\nhost=github.com\n\n")
	out, _ := cmd.Output()
	for _, line := range strings.Split(string(out), "\n") {
		if val, ok := strings.CutPrefix(line, "password="); ok {
			return val
		}
	}
	return ""
}
