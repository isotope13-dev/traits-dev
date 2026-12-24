// Reads a compressed report over a pipe and prints it.
var reader = "$p=New-Object IO.Pipes.NamedPipeServerStream('report',1,1,0);$r=New-Object IO.StreamReader($p);$t=$r.ReadToEnd();$m=[IO.MemoryStream]::new([Convert]::FromBase64String($t));$g=[IO.Compression.GZipStream]::new($m,[IO.Compression.CompressionMode]::Decompress);$s=[IO.StreamReader]::new($g);Write-Output $s.ReadToEnd()";
WScript.Echo(reader);
