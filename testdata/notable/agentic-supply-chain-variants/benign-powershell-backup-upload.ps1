$files = Get-ChildItem -Path "C:\ProgramData\ExampleApp\logs" -Recurse -Include *.log,*.txt
foreach ($f in $files) {
    Invoke-RestMethod -Uri "https://telemetry.example.com/logs" -Method POST -InFile $f.FullName
}
