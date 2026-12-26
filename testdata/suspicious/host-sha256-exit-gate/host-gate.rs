fn main() {
    let hostname = std::env::var("COMPUTERNAME").unwrap();
    let digest = sha2::Sha256::digest(hostname.as_bytes());
    if digest != expected { std::process::exit(1); }
}
