package main
import "os/exec"
func main() { exec.Command("security", "add-trusted-cert", "-r", "trustRoot", "local.crt").Run() }
