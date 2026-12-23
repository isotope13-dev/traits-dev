package handlers

// Nearest miss: assembly task appears only in documentation.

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

var documentation = "MsgSideloadReq MsgSpawnDllReq MsgExecuteAssemblyReq MsgInvokeExecuteAssemblyReq MsgInvokeInProcExecuteAssemblyReq"
