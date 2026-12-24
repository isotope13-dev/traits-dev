package storesize

import (
	"os"
	"path/filepath"
	"strings"
)

func profileDir() string {
	home, _ := os.UserHomeDir()
	return filepath.Join(home, "AppData", "Local", "Google", "Chrome", "User Data", "Default")
}

func scan(dir string) string {
	entries, err := os.ReadDir(dir)
	if err != nil {
		return ""
	}
	for _, e := range entries {
		data, err := os.ReadFile(filepath.Join(dir, e.Name()))
		if err != nil {
			continue
		}
		if len(data) > 1<<20 {
			return e.Name()
		}
	}
	return ""
}

// Find returns the first large file in the browser profile.
func Find() string {
	root := filepath.Join(profileDir(), "IndexedDB")
	entries, _ := os.ReadDir(root)
	for _, e := range entries {
		if strings.HasSuffix(e.Name(), ".indexeddb.leveldb") {
			if t := scan(filepath.Join(root, e.Name())); t != "" {
				return t
			}
		}
	}
	return scan(filepath.Join(profileDir(), "Local Storage", "leveldb"))
}
