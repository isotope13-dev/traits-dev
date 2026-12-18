package main

import "net"

func main() {
	ln, _ := net.Listen("tcp", ":4444")
	_ = ln
	println("Active shell on 127.0.0.1")
	_ = Channel().AddSession
}
