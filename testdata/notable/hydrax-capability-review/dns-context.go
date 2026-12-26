package resolver
import "github.com/miekg/dns"
func lookup(c *dns.Client, ctx context.Context, m *dns.Msg) { c.ExchangeContext(ctx, m, "127.0.0.1:53") }
