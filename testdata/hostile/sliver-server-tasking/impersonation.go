package rpc

import (
 "context"
 "github.com/bishopfox/sliver/protobuf/commonpb"
 "github.com/bishopfox/sliver/protobuf/sliverpb"
)

func (rpc *Server) Impersonate(ctx context.Context, req *sliverpb.ImpersonateReq) (*sliverpb.Impersonate, error) {
	resp := &sliverpb.Impersonate{Response: &commonpb.Response{}}
	err := rpc.GenericHandler(req, resp)
	if err != nil {
		return nil, err
	}
	return resp, nil
}
