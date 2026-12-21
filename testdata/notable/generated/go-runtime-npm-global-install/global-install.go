package tool

import "os/exec"

func install() {
	_ = exec.Command("npm", "install", "-g", "@vscode/ripgrep").Run()
}
