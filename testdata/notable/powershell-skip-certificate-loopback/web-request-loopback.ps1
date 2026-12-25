$urls = 'https://127.0.0.1:8480/livez','http://127.0.0.1:8480/livez'
foreach ($u in $urls) {
  $r = Invoke-WebRequest -Uri $u -SkipCertificateCheck -TimeoutSec 5
}
