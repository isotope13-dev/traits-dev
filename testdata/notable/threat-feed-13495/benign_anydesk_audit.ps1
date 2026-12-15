# Benign DFIR hunt / audit script checking AnyDesk artifacts (must not fire suspicious/hostile)
$conf = "$env:ProgramData\AnyDesk\system.conf"
if (Test-Path $conf) {
    Select-String -Path $conf -Pattern "ad.security.permission_profiles._unattended_access.pwd", "ad.security.permission_profiles._unattended_access.salt"
}
$trace = "$env:ProgramData\AnyDesk\ad_svc.trace"
if (Test-Path $trace) {
    Select-String -Path $trace -Pattern "anynet.any_socket - Logged in from"
}
