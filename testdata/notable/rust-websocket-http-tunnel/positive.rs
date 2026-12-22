use serde::{Deserialize, Serialize};
use tokio_tungstenite::connect_async;

#[derive(Serialize, Deserialize)]
enum Message {
    TunnelRequest { method: String, path: String },
    TunnelResponse { status: u16 },
}

async fn forward_request(forward_to: &str, req: Message) -> Message {
    let client = reqwest::Client::builder().build().unwrap();
    let _ = client.get(forward_to).send().await;
    let _ = req;
    Message::TunnelResponse { status: 200 }
}

pub async fn run(server_url: &str, forward_to: &str) {
    let (_stream, _) = connect_async(server_url).await.unwrap();
    let _ = forward_request(forward_to, Message::TunnelResponse { status: 200 }).await;
}
