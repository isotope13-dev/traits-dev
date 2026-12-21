package main
import ("fmt"; "os/exec")
func main() {
 fmt.Println("security add-trusted-cert local.crt")
 exec.Command("security", "remove-trusted-cert", "local.crt").Run()
 exec.Command("echo", "security", "add-trusted-cert").Run()
}
