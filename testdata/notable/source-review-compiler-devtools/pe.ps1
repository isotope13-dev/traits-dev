$pe = [BitConverter]::ToUInt32($body, 60)
$machine = [BitConverter]::ToUInt16($body, $pe + 4)
