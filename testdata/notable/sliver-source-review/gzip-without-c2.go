package transfer

func save(download *Download, lootName string) {
    download.Data, _ = new(encoders.Gzip).Decode(download.Data)
    loot.LootDownload(download, lootName)
}
