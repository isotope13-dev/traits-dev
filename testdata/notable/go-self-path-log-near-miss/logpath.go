package main

import (
	"log"
	"os"
	"path/filepath"
)

// logFile places a log next to the running binary.
func logFile() string {
	exe, err := os.Executable()
	if err != nil {
		log.Fatal(err)
	}
	return filepath.Join(filepath.Dir(exe), "app.log")
}

func main() { log.Println(logFile()) }
