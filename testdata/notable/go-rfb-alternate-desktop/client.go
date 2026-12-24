package display

import (
	"io"
	"net"
)

func greet(conn net.Conn) error {
	banner := make([]byte, 12)
	if _, err := io.ReadFull(conn, banner); err != nil {
		return err
	}
	_, err := conn.Write([]byte("RFB 003.008\n"))
	return err
}
