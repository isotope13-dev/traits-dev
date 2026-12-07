use std::process::Command;
pub fn report() {
    let _ = Command::new("/usr/bin/sh").arg("-c").arg("printf hello").status();
}
