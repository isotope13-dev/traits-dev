fn main() {
    let command = "echo ready; id -u";
    let _ = std::process::Command::new("sh").args(["-c", command]).output();
}
