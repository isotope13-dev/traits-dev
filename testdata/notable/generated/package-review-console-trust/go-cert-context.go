package main
import ("context"; "os/exec")
func main() { exec.CommandContext(context.Background(), "/usr/bin/security", "add-trusted-cert", "local.crt").Run() }
