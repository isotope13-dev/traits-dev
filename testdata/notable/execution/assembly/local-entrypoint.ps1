$module=[Reflection.Assembly]::Load([IO.File]::ReadAllBytes("tool.exe"))
$module.EntryPoint.Invoke($null,@())
