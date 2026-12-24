foreach ($dir in [System.IO.Directory]::GetDirectories('C:\Users\Public')) {
    $t = [System.IO.Path]::Combine($dir, 'access-check.tmp')
    try {
        [System.IO.File]::WriteAllText($t, 'x')
        [System.IO.File]::Delete($t)
        $ok += $dir
    } catch { }
}
