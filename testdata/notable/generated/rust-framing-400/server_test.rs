use std::io::Write;
use std::os::unix::net::UnixStream;

#[test]
fn serve_rejects_smuggling() {
    for smuggle in [
        &b"POST /auth HTTP/1.1\r\nHost: d\r\nTransfer-Encoding: chunked\r\nContent-Length: 5\r\n\r\n0\r\n\r\nGET /_ping HTTP/1.1\r\nHost: d\r\n\r\n"[..],
        &b"POST /auth HTTP/1.1\r\nHost: d\r\n Transfer-Encoding: chunked\r\n\r\n0\r\n\r\nGET /_ping HTTP/1.1\r\nHost: d\r\n\r\n"[..],
    ] {
        let (mut client, server) = UnixStream::pair().unwrap();
        let served = std::thread::spawn(move || serve(server));
        client.write_all(smuggle).unwrap();
        let mut got = Vec::new();
        client.read_to_end(&mut got).unwrap();
        served.join().unwrap().unwrap();
        let got = String::from_utf8_lossy(&got);
        assert!(got.starts_with("HTTP/1.1 400 Bad Request\r\n"), "{got}");
        assert_eq!(got.matches("HTTP/1.1 ").count(), 1, "{got}");
    }
}
