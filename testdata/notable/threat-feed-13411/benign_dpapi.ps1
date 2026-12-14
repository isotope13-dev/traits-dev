Add-Type -AssemblyName System.Security

$tokenPath = "$env:APPDATA\MyExampleApp\session.dat"
if (Test-Path $tokenPath) {
    $enc = [System.IO.File]::ReadAllBytes($tokenPath)
    $dec = [System.Security.Cryptography.ProtectedData]::Unprotect(
        $enc,
        $null,
        [System.Security.Cryptography.DataProtectionScope]::CurrentUser
    )
    $text = [System.Text.Encoding]::UTF8.GetString($dec)
    Write-Output "Loaded session token length: $($text.Length)"
}
