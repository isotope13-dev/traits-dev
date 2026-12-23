package handlers

// Synthetic nearest-miss fixture: an implant-side handler table that serves
// only ping and directory listing. It imports the implant package but
// registers no loader, migration or dump task.

import (
	"github.com/bishopfox/sliver/implant/sliver/pivots"
	"github.com/bishopfox/sliver/protobuf/sliverpb"
)

// RPCHandler is the signature every tasked message handler implements.
type RPCHandler func([]byte, func([]byte, error))

// handlers maps each tasking message to the function that serves it.
var handlers = map[uint32]RPCHandler{
	sliverpb.MsgPingReq: pingHandler,
	sliverpb.MsgLsReq:   dirListHandler,
}

func dirListHandler(data []byte, resp func([]byte, error)) {
	_ = pivots.Name
	resp(data, nil)
}

func pingHandler(data []byte, resp func([]byte, error)) {
	resp(data, nil)
}
