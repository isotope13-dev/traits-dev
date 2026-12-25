package pivot

import (
	"net"
)

func StartSession(peer string) (net.Conn, error) {
	return net.Dial("tcp", peer)
}
