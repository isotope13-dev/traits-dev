package main

import (
	"os"

	"golang.org/x/sys/windows/registry"
)

// The value is read only to skip a repeat write, and nothing turns it off.
func main() {
	key, _, err := registry.CreateKey(registry.CURRENT_USER, `Software\Microsoft\Windows\CurrentVersion\Run`, registry.QUERY_VALUE|registry.SET_VALUE)
	if err != nil {
		return
	}
	defer key.Close()
	exe, _ := os.Executable()
	if current, _, _ := key.GetStringValue("Updater"); current != exe {
		key.DeleteValue("Updater")
		key.SetStringValue("Updater", exe)
	}
}
