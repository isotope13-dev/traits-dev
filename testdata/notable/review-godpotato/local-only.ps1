$bytes = [IO.File]::ReadAllBytes("plugin.dll")
$module = [Reflection.Assembly]::Load($bytes)
$module.EntryPoint.Invoke($null, @())
