package agent
import "github.com/lin9527ya/blade/db"
func (t *ToolSet) lootExec() actool.CoreTool {
 return writeTool("credential_inventory", "Execute with a registered credential", obj(), func(ctx context.Context, args []byte) {
  command := buildLootCommand(kind, service, user, host, port, secretPath, remote, hostKeyOpts)
  t.submitToolMeta(ctx, "loot_exec", command, desc, timeout, nil)
 })
}
