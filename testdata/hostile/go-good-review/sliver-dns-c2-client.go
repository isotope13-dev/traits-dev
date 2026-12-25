package dnsclient

/*
	Sliver Implant Framework
*/

import (
	"github.com/bishopfox/sliver/implant/sliver/cryptography"
	"github.com/bishopfox/sliver/protobuf/dnspb"
	"github.com/miekg/dns"
)

type SliverDNSClient struct {
	dnsID uint32
}

func (s *SliverDNSClient) send() {
	msg := &dnspb.DNSMessage{Type: dnspb.DNSMessageType_DATA_FROM_IMPLANT}
	_ = msg
	_ = dns.Fqdn
	_ = cryptography.Random
}
