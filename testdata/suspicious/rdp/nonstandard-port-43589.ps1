$rdpRegPath = "HKLM:\SYSTEM\CurrentControlSet\Control\Terminal Server\WinStations\RDP-Tcp"
Set-ItemProperty -Path $rdpRegPath -Name "PortNumber" -Value 43589 -Type DWord
netsh advfirewall firewall add rule name="RDP-Alt" dir=in action=allow protocol=TCP localport=43589
wmic /namespace:\\root\cimv2\TerminalServices PATH Win32_TSGeneralSetting WHERE TerminalName="RDP-Tcp" CALL SetUserAuthenticationRequired 0
Restart-Service TermService -Force
