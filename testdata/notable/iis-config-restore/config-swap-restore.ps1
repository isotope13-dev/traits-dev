$ic = "$env:windir\System32\inetsrv\config"; $bak = "$ic\applicationHost.config.accbak"
Copy-Item -Force "$ic\applicationHost.config" $bak
try { & .\run-checks.ps1 } finally { Move-Item -Force $bak "$ic\applicationHost.config" }
