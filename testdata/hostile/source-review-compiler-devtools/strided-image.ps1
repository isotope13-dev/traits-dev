$pe = [BitConverter]::ToUInt32($body, 60)
$machine = [BitConverter]::ToUInt16($body, $pe + 4)
$out = $carrier[0 + ($i * $stride) + $skip]
