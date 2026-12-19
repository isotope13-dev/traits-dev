def read_code(blob)
  $s=New-Object System.IO.MemoryStream(,[System.Convert]::FromBase64String('H4sIAAAAAAAAAwtJLUktLskvLSpL1VEIzwMAAAA='));$t=(New-Object System.IO.StreamReader(New-Object System.IO.Compression.GzipStream($s,[System.IO.Compression.CompressionMode]::Decompress))).ReadToEnd(); Write-Output $t
end
