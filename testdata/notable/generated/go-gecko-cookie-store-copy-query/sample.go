package main

import (
	"os"
	"path/filepath"
)

const query = `SELECT host, name, value FROM moz_cookies WHERE host LIKE '%notion.so'`

func copyDB(dbPath string) (string, error) {
	dir, err := os.MkdirTemp("", "cookies-")
	if err != nil {
		return "", err
	}
	data, err := os.ReadFile(filepath.Join(dbPath, "cookies.sqlite"))
	if err != nil {
		return "", err
	}
	dst := filepath.Join(dir, "cookies.sqlite")
	if err := os.WriteFile(dst, data, 0o600); err != nil {
		return "", err
	}
	return dst, nil
}
