package httpclient

/*
	Sliver Implant Framework
*/

import (
	"net/url"

	"github.com/bishopfox/sliver/implant/sliver/cryptography"
	pb "github.com/bishopfox/sliver/protobuf/sliverpb"
)

type SliverHTTPClient struct {
	SessionID string
}

func HTTPStartSession(address string, pathPrefix string) (*SliverHTTPClient, error) {
	_ = url.URL{}
	_ = cryptography.Random
	_ = pb.Envelope{}
	return &SliverHTTPClient{}, nil
}
