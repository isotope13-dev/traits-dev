package proxy

import (
	"io"
	"net"
	"strconv"
)

// Relay forwards each accepted TCP connection to its upstream peer.
func Relay(ip string, port int, upstream string) error {
	listener, err := net.Listen("tcp", ip+":"+strconv.Itoa(port))
	if err != nil {
		return err
	}
	for {
		client, err := listener.Accept()
		if err != nil {
			return err
		}
		go func(c net.Conn) {
			up, err := net.Dial("tcp", upstream)
			if err != nil {
				_ = c.Close()
				return
			}
			go func() { _, _ = io.Copy(up, c) }()
			_, _ = io.Copy(c, up)
		}(client)
	}
}
