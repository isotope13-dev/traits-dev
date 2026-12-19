package tfrag

import (
	"context"
	"net"
	"time"
)

type Conn struct {
	net.Conn
	tcp *net.TCPConn
	ctx context.Context
}

func (c *Conn) Write(b []byte) (int, error) {
	sn := indexTLSServerNameFromHandshake(b)
	if sn == nil {
		return c.Conn.Write(b)
	}
	_ = c.tcp.SetNoDelay(true)
	defer func() { _ = c.tcp.SetNoDelay(false) }()
	splitIndexes := []int{sn.Index + 3}
	for i := 0; i <= len(splitIndexes); i++ {
		var payload []byte
		if i == 0 {
			payload = b[:splitIndexes[i]]
		} else {
			payload = b[splitIndexes[i-1]:]
		}
		if i != len(splitIndexes) {
			if err := writeAndWaitAck(c.ctx, c.tcp, payload, 500*time.Millisecond); err != nil {
				return 0, err
			}
		} else if _, err := c.Conn.Write(payload); err != nil {
			return 0, err
		}
	}
	return len(b), nil
}
