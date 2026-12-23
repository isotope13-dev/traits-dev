package command
import (
 api "github.com/bishopfox/sliver/client/console"
 "github.com/bishopfox/sliver/protobuf/commonpb"
 "github.com/desertbit/grumble"
)
func Monitor(ctx *grumble.Context, client *api.SliverConsoleClient) {
 // client.Rpc.MonitorStart(ctx, &commonpb.Empty{})
}
