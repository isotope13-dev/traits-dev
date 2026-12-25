package pivots

/*
	Sliver Implant Framework
*/

import (
	"github.com/bishopfox/sliver/protobuf/sliverpb"
	"github.com/lesnuages/go-winio"
)

type PivotListener struct{}

func CreateNamedPipePivotListener(address string, upstream chan<- *sliverpb.Envelope) (*PivotListener, error) {
	ln, err := winio.ListenPipe(address, nil)
	if err != nil {
		return nil, err
	}
	_ = ln
	_ = upstream
	return &PivotListener{}, nil
}
