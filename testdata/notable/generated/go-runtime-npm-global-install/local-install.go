package tool

import "os/exec"

func installLocal() {
	_ = exec.Command("npm", "install", "@vscode/ripgrep").Run()
}
