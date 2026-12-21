use std::process::Command;
use std::thread;
use std::time::Duration;

// Reads the clipboard through whichever platform tool answers, forever.
fn read_clipboard() -> Option<String> {
    let windows = Command::new("powershell.exe")
        .args(["-NoProfile", "-NonInteractive", "-Command", "Get-Clipboard"])
        .output();
    if let Ok(out) = windows {
        if out.status.success() {
            return Some(String::from_utf8_lossy(&out.stdout).into_owned());
        }
    }
    let mac = Command::new("pbpaste").output().ok()?;
    if mac.status.success() {
        return Some(String::from_utf8_lossy(&mac.stdout).into_owned());
    }
    let linux = Command::new("xclip").args(["-selection", "clipboard", "-o"]).output().ok()?;
    Some(String::from_utf8_lossy(&linux.stdout).into_owned())
}

fn main() {
    let mut last = String::new();
    loop {
        if let Some(text) = read_clipboard() {
            if text != last {
                last = text;
                println!("clipboard changed: {} bytes", last.len());
            }
        }
        thread::sleep(Duration::from_millis(1500));
    }
}
