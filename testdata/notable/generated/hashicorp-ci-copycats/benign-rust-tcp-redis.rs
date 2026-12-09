use std::env;
use std::io::Write;
use std::net::TcpStream;

pub fn ping_local_cache() {
    let tag = env::var("CACHE_NAMESPACE").unwrap_or_else(|_| "default".to_string());
    if let Ok(mut stream) = TcpStream::connect("127.0.0.1:6379") {
        let cmd = format!("PING {}\r\n", tag);
        let _ = stream.write_all(cmd.as_bytes());
    }
}
