package forwarder

// Tunnel proxy lifecycle: create the listener, serve it, then close it.
import (
    "github.com/bishopfox/sliver/implant/sliver/netstack"
    "github.com/things-go/go-socks5"
    "net"
)
type WGSocksServer struct {
    tunnel *netstack.Net
    listener net.Listener
}
func (s *WGSocksServer) Start() error {
    server := configuredServer()
    var err error
    s.listener, err = s.tunnel.ListenTCP(&net.TCPAddr{Port: 1080})
    if err != nil { return err }
    return server.Serve(s.listener)
}
func (s *WGSocksServer) Stop() { s.listener.Close() }
