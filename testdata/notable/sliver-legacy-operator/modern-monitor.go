package command
import (
 api "github.com/bishopfox/sliver/client/console"
 "github.com/bishopfox/sliver/protobuf/commonpb"
 "github.com/spf13/cobra"
)
func Monitor(ctx *cobra.Command, client *api.SliverClient) {
 _, err := client.Rpc.MonitorStart(ctx, &commonpb.Empty{})
 _ = err
}
