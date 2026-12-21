package example

import (
    "context"
    "os/exec"
)

func prepare(ctx context.Context, program string, args []string) *exec.Cmd {
    return exec.CommandContext(ctx, program, args...)
}
