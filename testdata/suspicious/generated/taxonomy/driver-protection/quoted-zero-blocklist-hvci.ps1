# Synthetic quoted-zero spelling: driver blocklist and memory integrity off.
reg add "HKLM\SOFTWARE\Policies\Microsoft\Windows\DeviceGuard" /v "VulnerableDriverBlocklistEnable" /t REG_DWORD /d "0" /f
reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard\Scenarios\HypervisorEnforcedCodeIntegrity" /v "Enabled" /t REG_DWORD /d "0" /f
