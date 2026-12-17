fn build(insecure: bool, req: reqwest::RequestBuilder) {
    let _ = reqwest::Client::builder().danger_accept_invalid_certs(insecure);
    let _ = req.basic_auth("user", Some("pass"));
    let _ = req.basic_auth_token("x");
}
