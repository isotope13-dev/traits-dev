package main

import "os/exec"

func ensureHelper(dir string) ([]byte, error) {
	cmd := exec.Command("npm", "install", "--no-save", "@vscode/ripgrep")
	cmd.Dir = dir
	return cmd.CombinedOutput()
}
