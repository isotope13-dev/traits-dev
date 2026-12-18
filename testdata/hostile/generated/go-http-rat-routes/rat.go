package main

import "net/http"

func main() {
	http.HandleFunc("/frame.jpg", frameHandler)
	http.HandleFunc("/exec", execHandler)
	http.HandleFunc("/keys", keysHandler)
}
