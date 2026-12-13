$startupLink = Join-Path ([Environment]::GetFolderPath('Startup')) 'Utility.lnk'
$shell = New-Object -ComObject WScript.Shell
# $link = $shell.CreateShortcut($startupLink)
$link = $shell.ExpandEnvironmentStrings('%APPDATA%')
