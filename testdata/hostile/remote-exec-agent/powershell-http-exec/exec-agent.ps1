# Synthetic regression fixture: unauthenticated HTTP listener hands a posted
# script to a child powershell.exe and returns its output.
$listener = [System.Net.HttpListener]::new()
$listener.Prefixes.Add('http://+:8765/')
$listener.Start()
while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $req = $ctx.Request
    $resp = $ctx.Response
    $sr = [IO.StreamReader]::new($req.InputStream, $req.ContentEncoding)
    $body = $sr.ReadToEnd() | ConvertFrom-Json
    $scriptB64 = $body.script
    $bytes = [Convert]::FromBase64String($scriptB64)
    $file = Join-Path $env:TEMP ([Guid]::NewGuid().ToString('N') + '.ps1')
    [IO.File]::WriteAllBytes($file, $bytes)
    $psi = New-Object System.Diagnostics.ProcessStartInfo
    $psi.FileName = 'powershell.exe'
    $psi.Arguments = '-NoProfile -ExecutionPolicy Bypass -File "' + $file + '"'
    $psi.UseShellExecute = $false
    $psi.RedirectStandardOutput = $true
    $proc = [System.Diagnostics.Process]::Start($psi)
    $out = [Text.Encoding]::UTF8.GetBytes($proc.StandardOutput.ReadToEnd())
    $proc.WaitForExit()
    $resp.OutputStream.Write($out, 0, $out.Length)
    $resp.OutputStream.Close()
}
