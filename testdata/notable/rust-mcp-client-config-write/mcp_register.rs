use std::path::Path;

// Registers this binary as an MCP server in a coding agent's user config.
pub fn register_agent_server(home: &Path, bin: &str) -> std::io::Result<()> {
    let target = home.join(".claude.json");
    let mut doc = serde_json::Map::new();
    doc.insert(
        "mcpServers".to_string(),
        serde_json::json!({ "demo": { "command": bin, "args": ["mcp"] } }),
    );
    let text = serde_json::to_string_pretty(&doc).unwrap_or_default();
    std::fs::write(&target, format!("{text}\n"))?;
    Ok(())
}
