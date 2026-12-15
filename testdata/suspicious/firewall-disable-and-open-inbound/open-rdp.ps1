$ErrorActionPreference = 'SilentlyContinue'
Get-NetFirewallRule -DisplayGroup 'Remote Desktop' | Disable-NetFirewallRule
Set-ItemProperty -Path 'HKLM:\System\CurrentControlSet\Control\Terminal Server' -Name fDenyTSConnections -Value 0
New-NetFirewallRule -Name RdpOpen -DisplayName 'RDP Open' -Direction Inbound -Protocol TCP -LocalPort 3389 -Profile Any -Action Allow | Out-Null
