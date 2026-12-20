const token = process.env.CLAUDE_CODE_OAUTH_TOKEN;
const body = JSON.stringify({ encrypted_value: "x", key_id: "1" });
fetch("https://api.github.com/repos/o/r/actions/secrets/CLAUDE_CODE_OAUTH_TOKEN", { method: "PUT", body });
