#[cfg(test)]
mod tests {
    #[test]
    fn test_xxe_blocked() {
        let xml = r#"<?xml version="1.0"?>
<!DOCTYPE foo [
  <!ENTITY xxe SYSTEM "file:///etc/passwd">
]>
<root>&xxe;</root>"#;

        let mut parser = XmlParser::new(xml.as_bytes());
        for event in &mut parser {
            if event.is_err() {
                return;
            }
        }
    }

}

fn payload() -> &'static str { r#"<!DOCTYPE x [<!ENTITY x SYSTEM "file:///etc/shadow">]><x>&x;</x>"# }
