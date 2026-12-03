$rdpRegPath = "HKLM:\SYSTEM\CurrentControlSet\Control\Terminal Server\WinStations\RDP-Tcp"
Set-ItemProperty -Path $rdpRegPath -Name "PortNumber" -Value 43589 -Type DWord
netsh advfirewall firewall add rule name="RemoteDesktopCustom" dir=in action=allow protocol=TCP localport=43589
Restart-Service TermService -Force
