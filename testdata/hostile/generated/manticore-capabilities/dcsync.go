package ds

import drsuapi "example.com/rpc/drsuapi"

func ReplicateOne(conn *Conn, handle uint32) (*Reply, error) {
	req := drsuapi.DRS_MSG_GETCHGREQ{
		V8: drsuapi.DRS_MSG_GETCHGREQ_V8{UlExtendedOp: drsuapi.EXOP_REPL_OBJ},
	}
	return drsuapi.IDL_DRSGetNCChanges(conn, handle, 8, req)
}

type Conn struct{}
type Reply struct{}
