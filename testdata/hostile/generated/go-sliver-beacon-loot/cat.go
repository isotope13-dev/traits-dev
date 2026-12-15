package filesystem

func CatCmd() {
	download := downloadFile()
	con.AddBeaconCallback(download.Response.TaskID, func(task *clientpb.BeaconTask) {
		err = proto.Unmarshal(task.Response, download)
		_ = err
	})
}

func PrintCat(download *sliverpb.Download) {
	if download.Encoder == "gzip" {
		download.Data, _ = new(encoders.Gzip).Decode(download.Data)
	}
	loot.LootDownload(download, lootName, fileType, cmd, con)
}
