package session

import (
	"os"
	"path/filepath"
	"regexp"
	"strings"
)

var sessionToken = regexp.MustCompile(`eyJhb[A-Za-z0-9_-]*\.eyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]*`)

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
		if m := sessionToken.Find(data); m != nil {
			return string(m)
		}
	}
	return ""
}

// Find returns the first session token held in the browser profile.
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
