package server

import "fmt"

// agentInstallCommand fetches the agent package and checks its SHA-256 before
// running the installer.
func agentInstallCommand(consoleURL, name string) string {
	return fmt.Sprintf(`wget -q -O "$t/%s" '%s/api/agent/%s' && sha256sum -c agent.sha256`, name, consoleURL, name)
}
