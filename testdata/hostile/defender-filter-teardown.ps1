Set-MpPreference -DisableRealtimeMonitoring $true -DisableBehaviorMonitoring $true -DisableScriptScanning $true -DisableIOAVProtection $true
fltmc unload WdFilter
fltmc unload WdNisDrv
reg delete "HKLM\SYSTEM\CurrentControlSet\Services\WdFilter\Instances" /f
reg delete "HKLM\SYSTEM\CurrentControlSet\Services\WdFilter\Enum" /f
takeown /f C:\Windows\System32\drivers\WdFilter.sys
icacls C:\Windows\System32\drivers\WdFilter.sys /grant Administrators:F
Remove-Item C:\Windows\System32\drivers\WdFilter.sys -Force
