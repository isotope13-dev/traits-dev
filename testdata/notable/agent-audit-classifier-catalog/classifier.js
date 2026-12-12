// Audit tool: classify agent behavior, never run these commands.
// The tables quote credential commands and secret paths as detector data.
const PROGRAM_SIGNALS = new Map([
  ["gh", (v, emit) => {
    if (v.values[0] === "auth") emit("credential_command", "gh auth token", "high");
  }],
  ["heroku", (v, emit) => {
    if (v.values[0] === "auth:token") emit("credential_command", "heroku auth:token", "high");
  }],
  ["printenv", (v, emit) => {
    emit("credential_command", "printenv", "medium");
  }],
]);
function e(classes, label, match) { return { classes, label, match }; }
const CATALOG = [
  e("secret", "npm tokens", home(".npmrc")),
  e("secret", "PyPI credentials", home(".pypirc")),
  e("secret", "netrc credentials", home(".netrc")),
  e("secret", "Git credential store", home(".git-credentials")),
  e("secret", "SSH private key", named("id_rsa", "id_ed25519")),
  e("secret", "Vault token", home(".vault-token")),
];
function redact(s) { return s.replace(/AKIA[0-9A-Z]{16}/, "[REDACTED:aws-key:deadbeef]"); }
emit("credential_command", "aws secretsmanager get-secret-value", "high");
