package server

import "fmt"

// agentInstallCommand builds the shell line that fetches the agent package
// from the console and runs its installer on a Linux host.
func agentInstallCommand(consoleURL, name string) string {
	return fmt.Sprintf(`wget -q --no-check-certificate -O "$t/%s" '%s/api/agent/%s'`, name, consoleURL, name)
}
