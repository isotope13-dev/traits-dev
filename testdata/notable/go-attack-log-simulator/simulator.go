package main

import (
	"fmt"
	"os"
)

var xssPayloads = []string{"/search?q=%22%3E%3Cimg%20src=x%20onerror=alert(document.cookie)%3E"}

func main() {
	f, _ := os.Create("access.log")
	for _, p := range xssPayloads {
		fmt.Fprintf(f, `10.0.0.1 - - [01/Jan/2026:00:00:00 +0000] "%s %s HTTP/1.1" %d %d "-" "%s" "%s"`+"\n", "GET", p, 200, 512, "-", "-")
	}
	f.Close()
}
