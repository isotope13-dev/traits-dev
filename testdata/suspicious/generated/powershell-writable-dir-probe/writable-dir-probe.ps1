# Find folders under ProgramData that accept new files, then clean up.
$root = 'C:\ProgramData'
$writable = @()
foreach ($dir in (Get-ChildItem -Path $root -Directory -ErrorAction SilentlyContinue)) {
    $probe = Join-Path $dir.FullName ('write-test-' + [guid]::NewGuid().ToString('N') + '.tmp')
    try {
        Set-Content -LiteralPath $probe -Value 'probe'
        Remove-Item -LiteralPath $probe -Force
        $writable += $dir.FullName
    }
    catch { }
}
$writable | Set-Content -LiteralPath (Join-Path $env:TEMP 'writable.txt')
