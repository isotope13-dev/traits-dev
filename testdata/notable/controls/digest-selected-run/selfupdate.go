package selfupdate

import (
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"os"
	"os/exec"
)

// Restart checks the downloaded binary against the release manifest and starts it.
func Restart(newBinary, wantSum string) error {
	b, err := os.ReadFile(newBinary)
	if err != nil {
		return err
	}
	sum := sha256.Sum256(b)
	if hex.EncodeToString(sum[:]) != wantSum {
		return fmt.Errorf("checksum mismatch for %s", newBinary)
	}
	return exec.Command(newBinary, os.Args[1:]...).Start()
}
