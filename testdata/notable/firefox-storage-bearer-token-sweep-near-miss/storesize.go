package storesize

import (
	"os"
	"path/filepath"
)

func firefoxProfiles() string {
	home, _ := os.UserHomeDir()
	return filepath.Join(home, "AppData", "Roaming", "Mozilla", "Firefox", "Profiles")
}

func LargestOriginEntry() string {
	profiles, err := os.ReadDir(firefoxProfiles())
	if err != nil {
		return ""
	}
	for _, p := range profiles {
		store := filepath.Join(firefoxProfiles(), p.Name(), "storage", "default")
		items, _ := os.ReadDir(store)
		for _, item := range items {
			data, err := os.ReadFile(filepath.Join(store, item.Name()))
			if err == nil && len(data) > 1<<20 {
				return item.Name()
			}
		}
	}
	return ""
}
