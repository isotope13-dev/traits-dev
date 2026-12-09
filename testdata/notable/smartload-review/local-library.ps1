$kernel = [Native]::GetModuleHandle("kernel32.dll")
$loader = [Native]::GetProcAddress($kernel, "LoadLibraryW")
