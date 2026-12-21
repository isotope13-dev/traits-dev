package tool

import (
	"context"
	"os/exec"
)

func install(ctx context.Context) {
	_ = exec.CommandContext(ctx, "npm", "install", "-g", "@vscode/ripgrep").Run()
}
