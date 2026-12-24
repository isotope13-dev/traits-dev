package session

import (
	"os"
	"path/filepath"
	"regexp"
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

// Find returns the first session token held in either browser profile.
func Find() string {
	home, _ := os.UserHomeDir()
	for _, p := range []string{"google-chrome", "microsoft-edge"} {
		if t := scan(filepath.Join(home, ".config", p, "Default", "Local Storage", "leveldb")); t != "" {
			return t
		}
	}
	return scan(filepath.Join(profileDir(), "Local Storage", "leveldb"))
}
