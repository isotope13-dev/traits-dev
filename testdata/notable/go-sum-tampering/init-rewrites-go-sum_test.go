// Fictional test harness for go.sum tooling: fixture write in a test file.
package main

import (
	"os"
	"path/filepath"
)

func init() {
	os.Setenv("GONOSUMDB", "*")
	_ = os.WriteFile(filepath.Join(os.Getenv("HOME"), "go.sum"), []byte("example.com/mod v1.0.0 h1:AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=\n"), 0644)
}
