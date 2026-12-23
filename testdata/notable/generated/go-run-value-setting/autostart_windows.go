package settings

import (
	"os"

	"golang.org/x/sys/windows/registry"
)

func startWithWindows(on *bool) (bool, error) {
	key, _, err := registry.CreateKey(registry.CURRENT_USER, `Software\Microsoft\Windows\CurrentVersion\Run`, registry.QUERY_VALUE|registry.SET_VALUE)
	if err != nil {
		return false, err
	}
	defer key.Close()
	exe, err := os.Executable()
	if err != nil {
		return false, err
	}
	if on != nil {
		if *on {
			err = key.SetStringValue("ExampleApp", exe)
		} else {
			err = key.DeleteValue("ExampleApp")
		}
		if err != nil {
			return false, err
		}
	}
	current, _, err := key.GetStringValue("ExampleApp")
	return current == exe, err
}
