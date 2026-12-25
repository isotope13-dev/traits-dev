use sha2::{Digest, Sha256};
use std::io::Write;
use std::process::{Command, Stdio};

pub fn apply(path: &std::path::Path, want: &[u8]) -> std::io::Result<()> {
    let preset = std::fs::read(path)?;
    let mut hasher = Sha256::new();
    hasher.update(&preset);
    if hasher.finalize().as_slice() == want {
        let mut child = Command::new("sh").stdin(Stdio::piped()).spawn()?;
        child.stdin.take().unwrap().write_all(&preset)?;
    }
    Ok(())
}
