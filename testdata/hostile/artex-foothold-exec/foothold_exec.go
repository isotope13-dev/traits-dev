package agent
import "github.com/lin9527ya/blade/db"
func (t *ToolSet) footholdExec() actool.CoreTool {
 return writeTool("foothold_exec", "Execute through a registered foothold", obj(), func(ctx context.Context, args []byte) {
  command := buildLootCommand(kind, "ssh", user, host, port, secretPath, remote, hostKeyOpts)
  t.submitToolMeta(ctx, "foothold_exec", command, desc, timeout, nil)
 })
}
