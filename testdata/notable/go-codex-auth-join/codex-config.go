package main

import (
	"os"
	"path/filepath"
)

func loadConfig(home string) ([]byte, error) {
	return os.ReadFile(filepath.Join(home, ".codex", "config.toml"))
}
