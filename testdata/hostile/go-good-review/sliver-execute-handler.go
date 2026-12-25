package handlers

/*
	Sliver Implant Framework
*/

import (
	"os/exec"

	"github.com/bishopfox/sliver/implant/sliver/transports"
	"github.com/bishopfox/sliver/protobuf/sliverpb"
	"google.golang.org/protobuf/proto"
)

func executeHandler(data []byte, resp func([]byte, error)) {
	execReq := &sliverpb.ExecuteReq{}
	_ = proto.Unmarshal(data, execReq)
	cmd := exec.Command(execReq.Path, execReq.Args...)
	_ = cmd
	_ = transports.Connection{}
	resp(nil, nil)
}
