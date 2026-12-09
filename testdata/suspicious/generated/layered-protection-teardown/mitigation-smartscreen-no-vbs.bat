:: Synthetic near-miss tuning script: names the mitigations to disable and
:: switches SmartScreen off, but leaves virtualization-based protections on
:: (HVCI Enabled stays 1 and no VBS policy is written).
powershell set-ProcessMitigation -System -Disable DEP,SEHOP,CFG
reg add "HKLM\SOFTWARE\Policies\Microsoft\Windows\System" /v "EnableSmartScreen" /t REG_DWORD /d "0" /f
reg add "HKLM\SYSTEM\CurrentControlSet\Control\DeviceGuard\Scenarios\HypervisorEnforcedCodeIntegrity" /v "Enabled" /t REG_DWORD /d "1" /f
