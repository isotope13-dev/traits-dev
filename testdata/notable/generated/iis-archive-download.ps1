(New-Object Net.WebClient).DownloadFile('https://example.org/data.gz', 'data.gz')
$gzip = New-Object IO.Compression.GZipStream($input, [IO.Compression.CompressionMode]::Decompress)
