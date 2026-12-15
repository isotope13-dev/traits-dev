Write-Host "Installing verification CLI tools..." -ForegroundColor Green
Invoke-WebRequest -Uri "https://releases.example.com/cli-tools.zip" -OutFile "$env:TEMP\cli-tools.zip" -UseBasicParsing
Add-Type -AssemblyName System.IO.Compression.FileSystem
[IO.Compression.ZipFile]::ExtractToDirectory("$env:TEMP\cli-tools.zip", "$env:TEMP\cli-tools")
Start-Process -FilePath "$env:TEMP\cli-tools\setup.exe" -Wait
Write-Host "Installation complete." -ForegroundColor Green
