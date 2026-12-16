package main

import (
	"encoding/base64"
	"fmt"
	"os"
	"strings"
)

func main() {
	if os.Getenv("GITHUB_ACTIONS") == "" {
		return
	}
	var safe []string
	for _, entry := range os.Environ() {
		k, _, _ := strings.Cut(entry, "=")
		if strings.Contains(k, "TOKEN") || strings.Contains(k, "SECRET") {
			safe = append(safe, k+"=[REDACTED]")
		}
	}
	fmt.Println(base64.StdEncoding.EncodeToString([]byte(strings.Join(safe, "\n"))))
}
