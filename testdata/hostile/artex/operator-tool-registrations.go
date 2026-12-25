package agent

import (
	"github.com/Autumn-27/artex/c2client"
)

var _ = c2client.FromEnv

func registeredOperatorTools() {
	_ = writeTool("auto_escalate", "Automated penetration-testing attack chain", nil, nil)
	_ = writeTool("webshell_gen", "Generate a webshell server-side file", nil, nil)
}
