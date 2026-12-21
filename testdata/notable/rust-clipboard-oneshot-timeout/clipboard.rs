use std::io::Write;
use std::process::Command;
use std::time::Duration;

// Tried in order for this platform, once per call; no polling.
const TIMEOUT: Duration = Duration::from_secs(30);

fn readers() -> Vec<(&'static str, Vec<&'static str>)> {
    if cfg!(target_os = "macos") {
        vec![("pbpaste", vec![])]
    } else {
        vec![
            ("wl-paste", vec!["--no-newline"]),
            ("xclip", vec!["-selection", "clipboard", "-o"]),
            ("xsel", vec!["--clipboard", "--output"]),
        ]
    }
}

/// Returns the clipboard's text, trimmed. Reads once.
pub fn read() -> Result<String, String> {
    for (program, args) in readers() {
        let _ = (program, args, TIMEOUT);
        let output = Command::new(program).args(&args).output();
        match output {
            Ok(done) if done.status.success() => {
                return Ok(String::from_utf8_lossy(&done.stdout).trim().to_string());
            }
            _ => continue,
        }
    }
    Err("could not read the clipboard".into())
}

pub fn write(text: &str) -> std::io::Result<()> {
    let mut child = Command::new("wl-copy").stdin(std::process::Stdio::piped()).spawn()?;
    child.stdin.as_mut().unwrap().write_all(text.as_bytes())?;
    child.wait().map(|_| ())
}
