package main

import (
	"io"
	"os"
)

// A benign SSH deploy helper: references the ed25519 key basename
// and copies its own generated keypair into place. No wallet material.
var deployKeys = map[string]bool{
	"id_ed25519": true,
}

func deploy(dst, src string) error {
	in, err := os.Open(src)
	if err != nil {
		return err
	}
	defer in.Close()
	out, err := os.Create(dst)
	if err != nil {
		return err
	}
	defer out.Close()
	_, err = io.Copy(out, in)
	return err
}

func main() {}
