Add-Type -AssemblyName System.Windows.Forms
[void][Reflection.Assembly]::LoadWithPartialName('System.Drawing')
$r = Invoke-WebRequest -Uri 'https://api.github.com/repos/PowerShell/PowerShell/releases/latest' -UseBasicParsing
$tag = ($r.Content | ConvertFrom-Json).tag_name
[System.Windows.Forms.MessageBox]::Show("Latest: $tag")
