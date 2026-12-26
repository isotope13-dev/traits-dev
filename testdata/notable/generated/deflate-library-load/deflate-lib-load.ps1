$DeflatedStream = New-Object IO.Compression.DeflateStream([IO.MemoryStream][Convert]::FromBase64String($EncodedCompressedFile),[IO.Compression.CompressionMode]::Decompress)
$UncompressedFileBytes = New-Object Byte[](64)
$DeflatedStream.Read($UncompressedFileBytes, 0, 64) | Out-Null
$Null = [Reflection.Assembly]::Load($UncompressedFileBytes)
$obj = New-Object Org.BouncyCastle.Asn1.DerInteger 1
