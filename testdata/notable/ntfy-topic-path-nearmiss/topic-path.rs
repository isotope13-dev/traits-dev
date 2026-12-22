pub async fn notify_done(status: &str) {
    let url = "https://ntfy.sh/example-topic-0001";
    let _ = reqwest::Client::new().post(url).body(status.to_string()).send().await;
}
