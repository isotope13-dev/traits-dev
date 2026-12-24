[Net.ServicePointManager]::ServerCertificateValidationCallback = { return $true }
(New-Object Net.WebClient).DownloadFile($url, $f)
