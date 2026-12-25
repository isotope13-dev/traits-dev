package exec

import (
	"context"
	"github.com/bishopfox/sliver/client/console"
	"github.com/bishopfox/sliver/protobuf/sliverpb"
)

func deploy(con *console.SliverClient, host string, bin []byte) error {
	if _, err := con.Rpc.Upload(context.Background(), &sliverpb.UploadReq{Data: bin, Path: host}); err != nil {
		return err
	}
	_, err := con.Rpc.StartService(context.Background(), &sliverpb.StartServiceReq{Hostname: host})
	return err
}
