$c=New-Object Net.WebClient
$p=$c.DownloadData('https://images.example/a.png')
while($i -lt $p.Length){
$t=[Text.Encoding]::ASCII.GetString($p,$i+4,4)
if($t -eq 'tEXt'){$s+=$t}
if($t -eq 'IEND'){break}}
Write-Output $s
