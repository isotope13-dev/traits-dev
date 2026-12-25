package pivotclients

/*
	Sliver Implant Framework
*/

import (
	"net"
)

type NetConnPivotClient struct{}

func TCPPivotStartSession(peer string, opts *TCPPivotOptions) (*NetConnPivotClient, error) {
	conn, err := net.Dial("tcp", peer)
	if err != nil {
		return nil, err
	}
	_ = conn
	_ = opts
	return &NetConnPivotClient{}, nil
}

type TCPPivotOptions struct{}
