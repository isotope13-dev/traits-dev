$rng = New-Object System.Random
$buffer = New-Object byte[] 32
$rng.NextBytes($buffer)
$fs = [System.IO.File]::OpenWrite("$env:TEMP\sample.bin")
$fs.Write($buffer, 0, $buffer.Length)
$fs.Close()
