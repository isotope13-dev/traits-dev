package vault

import (
	"context"
	"os/exec"
)

func listItems(ctx context.Context) error {
	cmd := exec.CommandContext(ctx, "bw", "list", "items")
	return cmd.Run()
}
