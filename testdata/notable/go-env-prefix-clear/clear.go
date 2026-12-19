package main

import (
	"os"
	"strings"
	"testing"
)

// clearCloudEnv empties every cloud variable so a test reads no machine state.
func clearCloudEnv(t *testing.T) {
	for _, entry := range os.Environ() {
		name, _, _ := strings.Cut(entry, "=")
		if strings.HasPrefix(name, "AWS_") {
			t.Setenv(name, "")
		}
	}
}
