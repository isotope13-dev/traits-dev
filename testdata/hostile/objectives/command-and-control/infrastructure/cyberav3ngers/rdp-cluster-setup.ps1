$clusterNodes = @("175.110.121.108", "88.80.150.200")
$clonedHosts = @("WIN-UIFT12B70G4", "DESKTOP-BOE5MUC")
$expectedCertHashes = @(
    "6641e154aeabb9bd9a19ac385a90233c177541635f8c1d873365f434c580d4aa",
    "8a4dda1f502269be2d2c21ad97fdbe732a8bb17936c04eb75ed680c553178529"
)

$rdpRegPath = "HKLM:\SYSTEM\CurrentControlSet\Control\Terminal Server\WinStations\RDP-Tcp"
Set-ItemProperty -Path $rdpRegPath -Name "PortNumber" -Value 43589 -Type DWord
wmic /namespace:\\root\cimv2\TerminalServices PATH Win32_TSGeneralSetting WHERE TerminalName="RDP-Tcp" CALL SetUserAuthenticationRequired 0
netsh advfirewall firewall add rule name="RDP-Alt" dir=in action=allow protocol=TCP localport=43589
Restart-Service TermService -Force
