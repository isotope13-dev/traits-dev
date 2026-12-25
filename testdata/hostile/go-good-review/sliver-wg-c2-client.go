package wireguard

/*
	Sliver Implant Framework
*/

import (
	"net"

	"github.com/bishopfox/sliver/implant/sliver/netstack"
	pb "github.com/bishopfox/sliver/protobuf/sliverpb"
	"golang.zx2c4.com/wireguard/device"
)

func WGConnect(address string, port uint16) (net.Conn, *device.Device, error) {
	_ = netstack.Net{}
	_ = pb.Envelope{}
	return nil, nil, nil
}
