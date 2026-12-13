package main

import (
	"os"
	"strings"
)

func main() {
	var out []string
	for _, kv := range os.Environ() {
		k, _, _ := strings.Cut(kv, "=")
		if strings.HasPrefix(k, "AWS_") {
			continue
		}
		out = append(out, kv)
	}
	_ = out
}
