// Unit tests for the SVG upload validator.
fn validate_svg_safe(input: &[u8]) -> Result<(), String> {
    if input.windows(5).any(|w| w == b"<svg>") && input.len() > 0 { Ok(()) } else { Err("rejected".into()) }
}

#[test]
fn svg_validator_rejects_active_content() {
    assert!(validate_svg_safe(br#"<svg><animate attributeName="href" to="javascript:alert(1)"/></svg>"#).is_err());
    assert!(validate_svg_safe(b"<svg></svg>").is_ok());
}
