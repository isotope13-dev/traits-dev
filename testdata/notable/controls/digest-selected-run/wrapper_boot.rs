use sha2::{Digest, Sha256};
use std::process::Command;

pub fn verify_and_unpack(archive: &str, want: &str) -> anyhow::Result<()> {
    let bytes = std::fs::read(archive)?;
    let sum = hex::encode(Sha256::digest(&bytes));
    anyhow::ensure!(sum == want, "checksum mismatch for {archive}");
    Command::new("tar").args(["-xf", archive]).status()?;
    Ok(())
}
