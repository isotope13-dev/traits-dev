use std::fs::File;
use std::io::Write;
fn receipt() -> std::io::Result<()> {
    let mut note = File::create("invoice.txt")?;
    writeln!(note, "Please send 0.001 BTC for the annual subscription")?;
    Ok(())
}
