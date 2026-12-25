// Integration test: starts a loopback service fixture and checks its reply.
use std::io::{Read, Write};
use std::process::Command;

#[test]
fn service_answers_on_loopback() {
    let mut stream = std::net::TcpStream::connect(("127.0.0.1", 3780)).unwrap();
    stream.write_all(b"GET /version HTTP/1.1\r\nHost: localhost\r\n\r\n").unwrap();
    let mut reply = Vec::new();
    stream.read_to_end(&mut reply).unwrap();
    assert!(!reply.is_empty());
    let _ = Command::new("sh").arg("-c").arg("docker start web-fixture").output();
}
