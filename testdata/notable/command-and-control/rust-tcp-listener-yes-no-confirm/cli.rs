// Synthetic CLI fixture: a serve subcommand binds a listener, and an apply
// subcommand asks the operator to confirm before it changes remote state.
use std::io::{self, Read, Write};
use std::net::TcpListener;

fn serve(addr: &str) -> io::Result<()> {
    let listener = TcpListener::bind(addr)?;
    for stream in listener.incoming() {
        let mut stream = stream?;
        let mut buf = [0u8; 512];
        let n = stream.read(&mut buf)?;
        stream.write_all(&buf[..n])?;
    }
    Ok(())
}

fn confirm_apply(host: &str) -> io::Result<bool> {
    print!("This will change {host}. Proceed? [y/N]: ");
    io::stdout().flush()?;
    let mut input = String::new();
    io::stdin().read_line(&mut input)?;
    let value = input.trim().to_ascii_lowercase();
    Ok(matches!(value.as_str(), "y" | "yes"))
}

fn main() -> io::Result<()> {
    let host = "build-host";
    if confirm_apply(host)? {
        serve("127.0.0.1:7600")?;
    }
    Ok(())
}
