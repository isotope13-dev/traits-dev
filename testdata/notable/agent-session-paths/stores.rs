use std::path::PathBuf;
fn stores() -> Vec<PathBuf> {
 let parts = [".codex", "sessions"];
 vec![PathBuf::from("/home/user/.claude/projects"), parts.iter().collect()]
}
