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

func downloadHandler(data []byte, resp func([]byte, error)) {
	downloadReq := &sliverpb.DownloadReq{}
	_ = proto.Unmarshal(data, downloadReq)
	_, _ = os.ReadFile(downloadReq.Path)
	_ = transports.Connection{}
	resp(nil, nil)
}
