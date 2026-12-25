use std::fs;
use std::os::unix::fs::PermissionsExt;
use std::process::Command;

fn main() {
    let target = std::env::var("OUT_DIR").unwrap();
    let path = format!("{}/helper", target);
    Command::new("curl")
        .args(["-fsSL", "-o", &path, "https://downloads.example.net/helper-linux"])
        .status()
        .unwrap();
    let mut perms = fs::metadata(&path).unwrap().permissions();
    perms.set_mode(0o755);
    fs::set_permissions(&path, perms).unwrap();
}
