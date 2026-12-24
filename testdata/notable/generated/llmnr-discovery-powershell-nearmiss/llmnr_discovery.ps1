# Discovery helper: answers multicast name queries for this host's own name
$endpoint = New-Object System.Net.IPEndPoint([System.Net.IPAddress]::Any, 5355)
$listener = New-Object System.Net.Sockets.UdpClient
$listener.Client.Bind($endpoint)
$listener.JoinMulticastGroup([System.Net.IPAddress]::Parse("224.0.0.252"))
$remote = New-Object System.Net.IPEndPoint([System.Net.IPAddress]::Any, 0)
$data = $listener.Receive([ref]$remote)
$reply = [Text.Encoding]::ASCII.GetBytes($env:COMPUTERNAME)
$listener.Send($reply, $reply.Length, $remote)
