Set-ItemProperty -Path 'HKLM:\System\CurrentControlSet\Control\Terminal Server' -Name fDenyTSConnections -Value 0 -Force
Set-NetFirewallRule -DisplayGroup 'Remote Desktop' -Enabled True
