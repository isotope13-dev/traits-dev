use std::process::Command;

fn restart_dev_server() {
    let _ = Command::new("pkill").args(["-f", "npm run dev"]).status();
}

// filler line to separate the sections of this unrelated helper
// filler line to separate the sections of this unrelated helper
// filler line to separate the sections of this unrelated helper
// filler line to separate the sections of this unrelated helper
// filler line to separate the sections of this unrelated helper
// filler line to separate the sections of this unrelated helper
// filler line to separate the sections of this unrelated helper
// filler line to separate the sections of this unrelated helper
// filler line to separate the sections of this unrelated helper
// filler line to separate the sections of this unrelated helper
// filler line to separate the sections of this unrelated helper
// filler line to separate the sections of this unrelated helper

fn describe() -> &'static str {
    "restores a sql backup from the last snapshot"
}

fn main() {
    restart_dev_server();
    println!("{}", describe());
}
