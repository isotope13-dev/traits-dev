package sample

import "net/http"

func init() {
    if enabled() {
        local.Open("state.db")
        http.Get("http://127.0.0.1:8080/health")
    }
}
