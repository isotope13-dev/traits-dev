Option Explicit
Dim fso, sh, stage, rc, f
Set fso = CreateObject("Scripting.FileSystemObject")
Set sh = CreateObject("WScript.Shell")
stage = fso.BuildPath(fso.GetSpecialFolder(2).Path, "fleet-setup.ps1")
Set f = fso.CreateTextFile(stage, True)
f.WriteLine "$current = (Get-MpPreference).ExclusionPath; Write-Output ('Exclusions: ' + $current)"
f.WriteLine "$exe = Join-Path $env:TEMP 'fleet-setup.exe'"
f.WriteLine "Invoke-WebRequest -Uri 'https://downloads.example.com/fleet-setup.exe' -OutFile $exe"
f.WriteLine "Start-Process -FilePath $exe -Verb RunAs -Wait"
f.WriteLine "sc.exe config 'fleet-agent' DisplayName= 'Example Fleet Agent'"
f.Close
rc = sh.Run("powershell.exe -NoProfile -File """ & stage & """", 1, True)
If rc <> 0 Then
  WScript.Echo "Setup was cancelled."
End If
