package admin

import "github.com/bishopfox/sliver/protobuf/sliverpb"

// API documentation only: con.Rpc.Execute() and con.Rpc.Screenshot().
// A ScreenshotReq is a tasking message, but no task is submitted here.
var request sliverpb.ScreenshotReq

// Callback examples are documentation, not executed operations:
// con.AddBeaconCallback(download.Response.TaskID, callback)
// proto.Unmarshal(task.Response, download)
// download.Data, err = new(encoders.Gzip).Decode(download.Data)
// loot.LootDownload(download, lootName, fileType, cmd, con)
