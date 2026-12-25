package handlers

/*
	Sliver Implant Framework
*/

import (
	"os"

	"github.com/bishopfox/sliver/implant/sliver/transports"
	"github.com/bishopfox/sliver/protobuf/sliverpb"
	"google.golang.org/protobuf/proto"
)

func uploadHandler(data []byte, resp func([]byte, error)) {
	uploadReq := &sliverpb.UploadReq{}
	_ = proto.Unmarshal(data, uploadReq)
	_ = os.WriteFile(uploadReq.Path, uploadReq.Data, 0644)
	_ = transports.Connection{}
	resp(nil, nil)
}
