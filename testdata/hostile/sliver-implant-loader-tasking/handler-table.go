package handlers

// Synthetic regression fixture: an implant-side handler table that registers
// in-memory sideload, spawn-DLL and process-migration tasks.

import (
	"github.com/bishopfox/sliver/implant/sliver/procdump"
	"github.com/bishopfox/sliver/implant/sliver/pivots"
	"github.com/bishopfox/sliver/protobuf/sliverpb"
)

// RPCHandler is the signature every tasked message handler implements.
type RPCHandler func([]byte, func([]byte, error))

// handlers maps each tasking message to the function that serves it.
var handlers = map[uint32]RPCHandler{
	sliverpb.MsgPingReq:           pingHandler,
	sliverpb.MsgSideloadReq:       sideloadHandler,
	sliverpb.MsgSpawnDllReq:       spawnDllHandler,
	sliverpb.MsgInvokeMigrateReq:  migrateHandler,
	sliverpb.MsgProcessDumpReq:    dumpHandler,
}

func sideloadHandler(data []byte, resp func([]byte, error)) {
	_ = pivots.Name
	_ = procdump.Name
	resp(data, nil)
}

func spawnDllHandler(data []byte, resp func([]byte, error)) {
	resp(data, nil)
}

func migrateHandler(data []byte, resp func([]byte, error)) {
	resp(data, nil)
}

func dumpHandler(data []byte, resp func([]byte, error)) {
	resp(data, nil)
}

func pingHandler(data []byte, resp func([]byte, error)) {
	resp(data, nil)
}
