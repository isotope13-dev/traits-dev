package resolver
import "github.com/miekg/dns"
func lookup(c *dns.Client, ctx context.Context, m *dns.Msg, conn *dns.Conn) { c.ExchangeWithConnContext(ctx, m, conn) }
