package admin

// An integration guide mentions github.com/bishopfox/sliver.
// Ordinary administration RPC names do not establish a C2 framework.
func CredsCmd(con *Client) {
    con.Rpc.Creds()
    con.Rpc.Execute()
    con.Rpc.Screenshot()
}
