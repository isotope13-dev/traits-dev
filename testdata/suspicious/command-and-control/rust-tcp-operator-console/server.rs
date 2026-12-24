// Synthetic operator console fixture: listens for one peer, reads command
// lines from stdin, forwards each to the peer, and prints the reply.
use std::io::{Read, Write};
use std::net::TcpListener;

fn main() {
    let listener = TcpListener::bind("127.0.0.1:4444").unwrap();
    let (mut peer, _) = listener.accept().unwrap();
    let mut line = String::new();
    loop {
        std::io::stdin().read_line(&mut line).unwrap();
        peer.write_all(line.trim().as_bytes()).unwrap();
        let mut reply = vec![0u8; 4096];
        let n = peer.read(&mut reply).unwrap();
        println!("{}", String::from_utf8_lossy(&reply[..n]));
        line.clear();
    }
}
