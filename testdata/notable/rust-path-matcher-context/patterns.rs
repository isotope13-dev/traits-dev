struct Pattern(&'static str);
impl Pattern { fn matches(&self, s: &str) -> bool { s.contains(self.0) } }
const PATHS: &[&str] = &["/etc/shadow", "/root/.ssh/id_rsa"];
const DOMAINS: &[&str] = &["https://webhook.site/upload"];
#[test]
fn matches_path() { let p = Pattern(PATHS[1]); assert!(p.matches("/root/.ssh/id_rsa")); }
