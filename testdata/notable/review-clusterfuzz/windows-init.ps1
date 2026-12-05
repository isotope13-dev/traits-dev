$domain = 'CLUSTERFUZZ-WIN'
$password = $webClient.DownloadString('http://metadata.google.internal/computeMetadata/v1/project/attributes/windows-password')
$group = 'Administrators'
$adsi = [ADSI]"WinNT://$env:COMPUTERNAME"
$existing.SetPassword($Password)
reg add "HKLM\SOFTWARE\Policies\Microsoft\Windows Defender" /v DisableAntispyware /t REG_DWORD /f /d 1
