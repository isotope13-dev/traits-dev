package pivotclients

/*
	Sliver Implant Framework
*/

import (
	"net/url"

	"github.com/lesnuages/go-winio"
)

type NetConnPivotClient struct{}

func NamedPipePivotStartSession(uri *url.URL, opts *NamedPipePivotOptions) (*NetConnPivotClient, error) {
	address := "\\\\" + uri.Hostname()
	conn, err := winio.DialPipe(address, nil)
	if err != nil {
		return nil, err
	}
	_ = conn
	return &NetConnPivotClient{}, nil
}

type NamedPipePivotOptions struct{}
