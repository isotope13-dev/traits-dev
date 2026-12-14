# Backup Zabbix config and local shell history for troubleshooting
Copy-Item "C:\ProgramData\Zabbix\zabbix_agentd.conf" "C:\Backup\zabbix_agentd.conf" -Force
Copy-Item "$env:APPDATA\Microsoft\Windows\PowerShell\PSReadLine\ConsoleHost_history.txt" "C:\Backup\history.txt" -Force
