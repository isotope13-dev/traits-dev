package command
import (
 api "github.com/bishopfox/sliver/client/console"
 "github.com/bishopfox/sliver/protobuf/commonpb"
 "github.com/desertbit/grumble"
)
func Monitor(ctx *grumble.Context, client *other.SliverConsoleClient) {
 _, err := client.Rpc.MonitorStart(ctx, &commonpb.Empty{})
 _ = err
}
