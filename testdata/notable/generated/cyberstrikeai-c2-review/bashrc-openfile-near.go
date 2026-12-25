package main

import (
	"fmt"
	"os"
	"path/filepath"
)

func install() {
	home, _ := os.UserHomeDir()
	line := fmt.Sprintf("\n(nohup %s &>/dev/null &)\n", "/usr/bin/mydaemon")
	f, err := os.OpenFile(filepath.Join(home, ".bashrc"), os.O_APPEND|os.O_WRONLY|os.O_CREATE, 0644)
	if err == nil {
		f.WriteString(line)
		f.Close()
	}
}
