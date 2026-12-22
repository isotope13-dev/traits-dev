use tokio_tungstenite::connect_async;

enum ChatMessage {
    Join { room: String },
    Text { body: String },
}

pub async fn run(url: &str) {
    let (mut stream, _) = connect_async(url).await.unwrap();
    let _ = ChatMessage::Join { room: "support".to_string() };
    let _ = &mut stream;
}
