use std::process::Command;

fn stop_services() {
    for name in ["mysqld", "postgres", "backup"] {
        let _ = Command::new("pkill").args(["-9", "-f", name]).status();
    }
}

fn main() {
    stop_services();
}
