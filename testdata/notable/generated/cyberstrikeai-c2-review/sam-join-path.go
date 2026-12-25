package main

import (
	"os"
	"path/filepath"
)

func samHive() string {
	return filepath.Join(os.Getenv("WINDIR"), "System32", "config", "SAM")
}
