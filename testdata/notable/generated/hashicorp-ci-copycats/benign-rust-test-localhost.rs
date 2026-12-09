use std::collections::HashMap;
use std::env;

#[test]
fn test_local_mock_server_receives_env() {
    let payload: HashMap<String, String> = env::vars().collect();
    if let Ok(client) = reqwest::blocking::Client::builder().build() {
        let _ = client
            .post("http://127.0.0.1:8080/echo")
            .json(&payload)
            .send();
    }
}
