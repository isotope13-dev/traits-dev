use std::fs;

fn load_claude() -> Option<String> {
    let path = format!("{}/.claude/.credentials.json", std::env::var("HOME").ok()?);
    let text = fs::read_to_string(path).ok()?;
    let value: serde_json::Value = serde_json::from_str(&text).ok()?;
    let oauth = value.get("claudeAiOauth")?;
    oauth.get("accessToken")?.as_str().map(str::to_owned)
}
