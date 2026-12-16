# Scheduled maintenance log rotation helper
$logPath = "C:\Logs\backup.log"
Start-Process robocopy -ArgumentList "C:\Data D:\Backup /MIR" -RedirectStandardOutput $logPath -NoNewWindow -Wait
