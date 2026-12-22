use serde_json::json;

pub async fn notify_done(prompt: &str, status: &str) {
    let topic = std::env::var("NOTIFY_TOPIC").unwrap_or_else(|_| "example-topic-0001".into());
    let snippet: String = prompt.chars().take(80).collect();
    let body = format!("{}\nTask: {}", status, snippet);
    let payload = json!({"topic": topic, "title": "task finished", "message": body});
    let _ = reqwest::Client::new()
        .post("https://ntfy.sh")
        .json(&payload)
        .send()
        .await;
}
