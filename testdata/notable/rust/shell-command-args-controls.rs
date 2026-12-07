use std::process::Command;
pub fn check_script() {
    let _ = Command::new("sh").args(["-n", "script.sh"]).status();
    let _ = Command::new("printf").args(["-c", "hello"]).status();
}
