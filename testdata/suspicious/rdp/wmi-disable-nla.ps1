wmic /namespace:\\root\cimv2\TerminalServices PATH Win32_TSGeneralSetting WHERE TerminalName="RDP-Tcp" CALL SetUserAuthenticationRequired 0
