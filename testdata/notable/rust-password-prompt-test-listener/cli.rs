use std::io::{self, Read, Write};
use std::net::TcpListener;

fn read_password() -> String {
    let mut password = String::new();
    io::stdin().read_line(&mut password).unwrap();
    password.trim().to_string()
}

fn main() {
    let token = read_password();
    println!("token length {}", token.len());
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn serves_canned_reply() {
        let listener = TcpListener::bind("127.0.0.1:0").unwrap();
        let addr = listener.local_addr().unwrap();
        let handle = std::thread::spawn(move || {
            let (mut stream, _) = listener.accept().unwrap();
            let mut buf = [0u8; 64];
            let _ = stream.read(&mut buf).unwrap();
            stream.write_all(b"HTTP/1.1 200 OK\r\n\r\n").unwrap();
        });
        let _ = std::net::TcpStream::connect(addr).unwrap();
        handle.join().unwrap();
    }
}
