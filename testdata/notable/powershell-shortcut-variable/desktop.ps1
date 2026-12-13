$desktopLink = Join-Path ([Environment]::GetFolderPath('Desktop')) 'Utility.lnk'
$shell = New-Object -ComObject WScript.Shell
$link = $shell.CreateShortcut($desktopLink)
$link.TargetPath = 'C:\Tools\Utility.exe'
$link.Save()
