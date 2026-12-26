# Nightly report. The module is fetched once at setup; the task runs a local file.
Invoke-WebRequest https://intranet.example.com/report.ps1 -OutFile C:\Ops\report.ps1
schtasks /Create /TN "NightlyReport" /SC DAILY /ST 02:00 /TR "powershell -NoProfile -File C:\Ops\report.ps1" /F
$v = (New-Object Net.WebClient).DownloadString('https://intranet.example.com/version.txt')
