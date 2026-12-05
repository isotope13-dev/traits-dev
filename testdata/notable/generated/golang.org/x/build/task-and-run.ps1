$BuilderDataRoot = 'https://storage.googleapis.com/go-builder-data/'
Set-ExecutionPolicy Bypass -Scope Process -Force
$action = New-ScheduledTaskAction -Execute "C:\worker\agent.exe"
Register-ScheduledTask -TaskName 'Worker' -Action $action
New-ItemProperty -Path "HKLM:\Software\Microsoft\Windows\CurrentVersion\Run" -Name "Worker" -Value "C:\worker\agent.exe"
