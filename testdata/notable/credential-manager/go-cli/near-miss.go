package vault

import (
	"context"
	"os/exec"
)

func status(ctx context.Context) error {
	cmd := exec.CommandContext(ctx, "bw", "status")
	if err := cmd.Run(); err != nil {
		return err
	}
	tool := "op"
	_ = exec.CommandContext(ctx, tool, "whoami")
	return exec.CommandContext(ctx, "pass", "ls").Run()
}
