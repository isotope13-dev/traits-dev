//go:build windows

package main

import (
	"os"
	"strings"
)

func inAnalysisDirectory() bool {
	dir, _ := os.Getwd()
	for _, s := range []string{"C:\\sample", "C:\\malware", "C:\\sandbox", "C:\\analysis"} {
		if strings.EqualFold(dir, s) {
			return true
		}
	}
	return false
}

func main() {
	if inAnalysisDirectory() {
		os.Exit(0)
	}
}
