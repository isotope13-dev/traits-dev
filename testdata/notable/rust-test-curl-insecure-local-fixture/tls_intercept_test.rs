use test_utils::msb_test;

#[msb_test]
async fn tls_intercept_substitutes_secret_in_body() {
    let mut server = HostHttps::start().await.expect("https fixture");
    let port = server.port();
    let sb = spawn_secret_curl_sandbox("tls-intercept-secret", port, "host.microsandbox.internal", false).await;

    let out = sb
        .shell(format!(
            r#"set -eu
body=/tmp/secret-body
printf '%s' "$API_KEY" > "$body"
curl -k --http1.1 -m 60 -sS -o /tmp/response -H 'content-type: text/plain' --data-binary @"$body" https://host.microsandbox.internal:{port}/secret
cat /tmp/response"#
        ))
        .await
        .expect("shell");
    assert!(out.stdout().contains("ok"));
    teardown(sb).await;
}
