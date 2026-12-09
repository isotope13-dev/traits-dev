Invoke-WebRequest "https://example.invalid/tool.zip" -OutFile "$env:TEMP\tool.zip"
Expand-Archive "$env:TEMP\tool.zip" "C:\Program Files\Vendor" -Force
Start-Process "C:\Program Files\Vendor\tool.exe"
schtasks /create /tn "VendorUpdate" /tr "C:\Program Files\Vendor\tool.exe" /sc daily /f
