$pe = [BitConverter]::ToUInt32($body, 20)
$machine = [BitConverter]::ToUInt16($body, $pe + 4)
