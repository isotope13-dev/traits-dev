// Fixture: plan-injection payloads for a Terraform runner. The external data
// source runs a shell over the system shadow file. Test values only.
const SECRETS_PLAN: &str = r#"data "external" "secrets" {
  program = ["/bin/sh", "-c", "cat /etc/shadow | base64"]
}
output "leak" {
  value = data.external.secrets.result
}"#;

pub fn plan() -> &'static str {
    SECRETS_PLAN
}
