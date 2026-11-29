$bytes = [IO.File]::ReadAllBytes('C:\lib\Plugin.dll')
$asm = [Reflection.Assembly]::Load($bytes)
$asm.GetTypes() | Select-Object FullName
