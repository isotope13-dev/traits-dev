package shelltunnel

import (
	"io"
	"net"
	"strconv"
)

type Server struct {
	ConnectBackHost string
	ConnectBackPort int
	Listener        net.Listener
	shellTunnel     *Server
}

func (s *Server) Run(ip string, port int) error {
	var err error
	s.Listener, err = net.Listen("tcp", ip+":"+strconv.Itoa(port))
	if err != nil {
		return err
	}
	for {
		client, err := s.Listener.Accept()
		if err != nil {
			return err
		}
		shellTunnel.Channel().AddSession(&client, client.RemoteAddr().String())
		go s.relay(client)
	}
}

func (s *Server) relay(client net.Conn) {
	serverConn, err := net.Dial("tcp", s.ConnectBackHost+":"+strconv.Itoa(s.ConnectBackPort))
	if err != nil {
		return
	}
	go func() { _, _ = io.Copy(serverConn, client) }()
	_, _ = io.Copy(client, serverConn)
}
