// Synthetic near miss: runs one fixed local command and sends its output to
// a collector. No command text arrives from the network.
use std::io::Write;
use std::net::TcpStream;
use std::process::Command;

fn disk_report() -> String {
    let out = Command::new("df").arg("-h").output().expect("df");
    String::from_utf8_lossy(&out.stdout).to_string()
}

fn main() {
    let body = disk_report();
    let mut s = TcpStream::connect("collector.example.invalid:8443").unwrap();
    s.write_all(body.as_bytes()).unwrap();
}
