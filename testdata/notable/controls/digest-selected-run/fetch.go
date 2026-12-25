package tool

import (
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"os"
	"os/exec"
)

func Install(archive, want, dir string) error {
	raw, err := os.ReadFile(archive)
	if err != nil {
		return err
	}
	sum := sha256.Sum256(raw)
	if hex.EncodeToString(sum[:]) != want {
		return fmt.Errorf("checksum mismatch for %s", archive)
	}
	return exec.Command("tar", "-xf", archive, "-C", dir).Run()
}
