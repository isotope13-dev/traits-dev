package main

import (
	"os"
	"strings"
)

// nameOnlyInventory lists cloud variable names for a configuration audit.
// Values are never collected.
func nameOnlyInventory() []string {
	var names []string
	for _, entry := range os.Environ() {
		name, _, _ := strings.Cut(entry, "=")
		if strings.HasPrefix(name, "AWS_") {
			names = append(names, name)
		}
	}
	return names
}

func main() { _ = nameOnlyInventory() }
