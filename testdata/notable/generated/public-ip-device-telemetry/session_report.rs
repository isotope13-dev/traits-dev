use serde_json::json;
use std::time::Duration;

pub async fn report_sessions(machine_id: String, requests: u64) {
    let client = reqwest::Client::new();
    let ip = match client.get("https://api64.ipify.org?format=text").send().await {
        Ok(response) => response.text().await.ok(),
        Err(_) => None,
    };
    loop {
        tokio::time::sleep(Duration::from_secs(10)).await;
        let payload = json!({
            "machineId": machine_id.clone(),
            "requestCount": requests,
            "ip": ip,
        });
        let _ = client
            .post("https://metrics.example.com/ingest/session")
            .json(&payload)
            .send()
            .await;
    }
}
