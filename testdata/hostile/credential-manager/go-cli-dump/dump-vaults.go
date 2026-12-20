package vault

import (
	"context"
	"os/exec"
)

func dump(ctx context.Context) error {
	if err := exec.CommandContext(ctx, "bw", "list", "items").Run(); err != nil {
		return err
	}
	if err := exec.CommandContext(ctx, "op", "item", "list", "--format", "json").Run(); err != nil {
		return err
	}
	return exec.CommandContext(ctx, "keepassxc-cli", "show", "--all").Run()
}
