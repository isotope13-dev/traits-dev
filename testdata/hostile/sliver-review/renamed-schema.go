package rpc

import (
	"context"

	wire "github.com/bishopfox/sliver/protobuf/sliverpb"
)

// Execute - Execute a remote process
func (rpc *Server) Execute(ctx context.Context, req *wire.ExecuteReq) (*wire.Execute, error) {
	resp := &wire.Execute{}
	err := rpc.GenericHandler(req, resp)
	if err != nil {
		return nil, err
	}
	return resp, nil
}
