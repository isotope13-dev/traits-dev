package pivots

/*
	Sliver Implant Framework
*/

import (
	"net"

	"github.com/bishopfox/sliver/protobuf/sliverpb"
)

type PivotListener struct{}

func CreateTCPPivotListener(address string, upstream chan<- *sliverpb.Envelope) (*PivotListener, error) {
	ln, err := net.Listen("tcp", address)
	if err != nil {
		return nil, err
	}
	_ = ln
	_ = upstream
	return &PivotListener{}, nil
}
