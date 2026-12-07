# The screen changes every second: the recorder saves a frame only when it changed.
# (A scheduled task in the person's session: it outlives this step.)
$clock = "$env:RUNNER_TEMP\clock.ps1"
"`$host.UI.RawUI.WindowTitle = 'KORTIX CAPTURE MSI VERIFY'; while (`$true) { Clear-Host; 'KORTIX CAPTURE MSI VERIFY'; Get-Date -Format 'HH:mm:ss.fff'; Start-Sleep 1 }" | Set-Content $clock
schtasks /Create /TN kcap-clock /TR "powershell.exe -NoExit -ExecutionPolicy Bypass -File `"$clock`"" /SC ONCE /ST 23:59 /RU "$env:USERDOMAIN\$env:USERNAME" /IT /F | Out-Null
schtasks /Run /TN kcap-clock | Out-Null
$msi = "$env:RUNNER_TEMP\msi\KortixCapture-$($env:TAG)-x64.msi"
$p = Start-Process msiexec.exe -ArgumentList "/i", "`"$msi`"", "/qn", "/l*v", "`"$env:EV\msi-install.log`"", "KORTIX_URL=$env:KORTIX_URL_FOR_MSI", "ENROLLMENT_TOKEN=$env:TOKEN_FOR_MSI" -Wait -PassThru
"msiexec exit: $($p.ExitCode)" | Tee-Object "$env:EV\install.txt"
if ($p.ExitCode -ne 0) { throw "msiexec failed: $($p.ExitCode)" }
# The token never reaches the MSI log (Hidden property).
"token in msi log: $([bool](Select-String -Path "$env:EV\msi-install.log" -Pattern $env:TOKEN_FOR_MSI -SimpleMatch -Quiet))" | Tee-Object -Append "$env:EV\install.txt"
$svc = Get-CimInstance Win32_Service -Filter "Name='KortixCapture'"
@{ state = $svc.State; start_mode = $svc.StartMode; account = $svc.StartName; path = $svc.PathName } | ConvertTo-Json | Tee-Object "$env:EV\service.json"
sc.exe qfailure KortixCapture | Out-File "$env:EV\service_failure.txt"
$key = "HKLM:\SOFTWARE\Policies\Kortix\Capture"
$acl = Get-Acl $key
@{
  protected = $acl.AreAccessRulesProtected
  identities = @($acl.Access | ForEach-Object { "$($_.IdentityReference)" } | Sort-Object -Unique)
  url = (Get-ItemProperty $key).Url
} | ConvertTo-Json | Tee-Object "$env:EV\policy_key.json"
# A standard user cannot read the key: log on as one and try.
# 14 characters: `net user` asks for confirmation above that, and fails without a console.
$pw = "Kc1-" + [guid]::NewGuid().ToString("N").Substring(0, 10)
net user kcapstd $pw /add | Out-Null
if ($LASTEXITCODE -ne 0) { throw "net user /add failed" }
Add-Type -TypeDefinition 'using System; using System.Runtime.InteropServices; public static class KcLogon { [DllImport("advapi32.dll", SetLastError = true, CharSet = CharSet.Unicode)] public static extern bool LogonUser(string user, string domain, string password, int type, int provider, out IntPtr token); }'
$tok = [IntPtr]::Zero
if (-not [KcLogon]::LogonUser("kcapstd", $env:COMPUTERNAME, $pw, 2, 0, [ref]$tok)) { throw "LogonUser failed: $([Runtime.InteropServices.Marshal]::GetLastWin32Error())" }
$h = New-Object Microsoft.Win32.SafeHandles.SafeAccessTokenHandle $tok
$read = [System.Security.Principal.WindowsIdentity]::RunImpersonated($h, [Func[string]] {
  try {
    $k = [Microsoft.Win32.RegistryKey]::OpenBaseKey("LocalMachine", "Registry64").OpenSubKey("SOFTWARE\Policies\Kortix\Capture")
    if ($k) { "read: token=" + [bool]$k.GetValue("EnrollmentToken") } else { "read: no key" }
  } catch { $b = $_.Exception.GetBaseException(); "error: " + $b.GetType().Name + ": " + $b.Message }
})
"standard user: $read" | Tee-Object -Append "$env:EV\install.txt"
net user kcapstd /delete | Out-Null
