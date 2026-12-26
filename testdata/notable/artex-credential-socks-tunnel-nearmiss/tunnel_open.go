package agent
import "github.com/Autumn-27/artex/db"
func (t *ToolSet) tunnelOpen() actool.CoreTool {
 return writeTool("status_open", "Report tunnel status", obj(), func(ctx context.Context, args []byte) {
  command := buildTunnelCommand(kind, user, host, sshPort, localPort, secretPath, hostKeyOpts, proxyCommand)
  t.submitToolMeta(ctx, "tunnel_open", command, desc, ttl, nil)
 })
}
