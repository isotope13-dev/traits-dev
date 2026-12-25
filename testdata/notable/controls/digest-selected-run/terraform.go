package tf

import (
	"crypto/sha256"
	"fmt"
	"os"
	"os/exec"
)

func Run(bin, wantSum string, args ...string) error {
	data, err := os.ReadFile(bin)
	if err != nil {
		return err
	}
	if sum := fmt.Sprintf("%x", sha256.Sum256(data)); sum != wantSum {
		return fmt.Errorf("terraform binary %s has checksum %s", bin, sum)
	}
	cmd := exec.Command(bin, args...)
	cmd.Stdout, cmd.Stderr = os.Stdout, os.Stderr
	return cmd.Run()
}
