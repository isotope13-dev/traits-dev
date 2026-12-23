package rpc

import (
	"context"

	"github.com/bishopfox/sliver/protobuf/sliverpb"
)

// Execute - Execute a remote process
func (rpc *Server) Execute(ctx context.Context, req *sliverpb.ExecuteReq) (*sliverpb.Execute, error) {
	resp := &sliverpb.Execute{}
	// rpc.GenericHandler(req, resp)
	_ = "rpc.GenericHandler(req, resp)"
	var err error
	if err != nil {
		return nil, err
	}
	return resp, nil
}
