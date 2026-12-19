package main

import (
	"os"
	"path/filepath"
)

func load(home string) ([]byte, error) {
	return os.ReadFile(filepath.Join(home, ".codex", "auth.json"))
}
