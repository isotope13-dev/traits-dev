package proxy

import "net"

func startProxyListener() error {
	ln, err := net.Listen("tcp", "127.0.0.1:8080")
	if err != nil {
		return err
	}
	go func() {
		conn, _ := ln.Accept()
		_ = conn
	}()
	return nil
}
