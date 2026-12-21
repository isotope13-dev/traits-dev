package main
import "os"
const routeFile = "/etc/hosts"
func main() { os.Rename("replacement", routeFile) }
