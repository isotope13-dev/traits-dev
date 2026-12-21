fn request() -> serde_json::Value {
    serde_json::json!({"id": 1, "method": "Storage.setCookies", "params": {"cookies": []}})
}
fn clear_request() -> serde_json::Value {
    serde_json::json!({"id": 2, "method": "Storage.clearCookies"})
}
