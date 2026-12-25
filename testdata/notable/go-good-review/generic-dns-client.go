package resolver

import (
	"github.com/miekg/dns"
)

type DNSClient struct {
	server string
}

func (c *DNSClient) lookup(name string) (*dns.Msg, error) {
	m := new(dns.Msg)
	m.SetQuestion(dns.Fqdn(name), dns.TypeA)
	return dns.Exchange(m, c.server)
}
