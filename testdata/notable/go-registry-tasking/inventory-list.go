package inventory

import "context"

func List(client *InventoryClient) {
    client.Rpc.RegistryListSubKeys(context.Background(), request)
    client.Rpc.RegistryListValues(context.Background(), request)
}
