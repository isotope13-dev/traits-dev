package settings

import (
	"os"

	"golang.org/x/sys/windows/registry"
)

const runPath = `Software\Microsoft\Windows\CurrentVersion\Run`

func SetAutostart(enabled bool) error {
	key, err := registry.OpenKey(registry.CURRENT_USER, runPath, registry.SET_VALUE)
	if err != nil {
		return err
	}
	defer key.Close()
	if !enabled {
		return key.DeleteValue("ExampleApp")
	}
	exe, err := os.Executable()
	if err != nil {
		return err
	}
	return key.SetStringValue("ExampleApp", exe)
}

func Autostart() bool {
	key, err := registry.OpenKey(registry.CURRENT_USER, runPath, registry.QUERY_VALUE)
	if err != nil {
		return false
	}
	defer key.Close()
	_, _, err = key.GetStringValue("ExampleApp")
	return err == nil
}
