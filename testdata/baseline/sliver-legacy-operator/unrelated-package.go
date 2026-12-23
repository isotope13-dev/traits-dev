package command
import (
 api "example.org/admin/console"
 "github.com/bishopfox/sliver/protobuf/commonpb"
 "github.com/desertbit/grumble"
)
func Monitor(ctx *grumble.Context, client *api.SliverConsoleClient) {
 _, err := client.Rpc.MonitorStart(ctx, &commonpb.Empty{})
 _ = err
}
