package main

import "net/http"

func init() {
    configureFlags()
}

func main() {
    local.Open("state.db")
    http.Get("http://127.0.0.1:8080/health")
}
