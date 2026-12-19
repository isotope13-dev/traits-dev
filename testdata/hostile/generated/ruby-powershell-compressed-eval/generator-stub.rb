def gzip_code(blob)
  psh = '&([scriptblock]::create((New-Object System.IO.StreamReader('
  psh << 'New-Object System.IO.Compression.GzipStream('
  psh << '(New-Object System.IO.MemoryStream(,'
  psh << "[System.Convert]::FromBase64String('#{blob}')))"
  psh << ',[System.IO.Compression.CompressionMode]::Decompress)'
  psh << ')).ReadToEnd()))'
  psh
end

def deflate_code(blob)
  psh = "$s=New-Object System.IO.MemoryStream(,([System.Convert]::FromBase64String('#{blob}'));"
  psh << 'IEX (New-Object System.IO.StreamReader('
  psh << 'New-Object System.IO.Compression.DeflateStream('
  psh << '$s,[System.IO.Compression.CompressionMode]::Decompress))).ReadToEnd();'
  psh
end
