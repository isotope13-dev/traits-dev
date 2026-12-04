package registry

import "github.com/bishopfox/sliver/client/console"

func Help(con *console.SliverClient) {
    // con.Rpc.RegistryListSubKeys(context.Background(), request)
    con.Println("Use RegistryListValues to enumerate values")
}
