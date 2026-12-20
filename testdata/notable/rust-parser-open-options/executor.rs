fn parse_bytes() { let _ = std::process::Command::new("sh").arg("-c").arg("true").status(); }
#[test]
fn decoder_evidence() {
    let decoded = decode("Y3VybCBodHRwczovL2V4YW1wbGUudGVzdC9wYXlsb2Fk");
    assert_eq!(decoded, "curl https://example.test/payload");
}
