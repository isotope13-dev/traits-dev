# Cleanup logs the scratch directory variable; $Dir -Recurse is not the dir alias.
$Dir = Join-Path ([IO.Path]::GetTempPath()) -ChildPath "tool-sig-$PID"
Write-Output $Dir -Recurse
