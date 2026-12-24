param([int]$Shard = 1)
$remaining = @(go list ./...)
$packages = @()
for ($i = $Shard - 1; $i -lt $remaining.Count; $i += 4) {
    $packages += $remaining[$i]
}
go test @packages
