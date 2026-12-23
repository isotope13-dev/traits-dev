mod common;
use common::answer_to;

/// Each of these is refused with 400 and the connection is closed.
#[test]
fn requests_it_cannot_frame_are_refused() {
    for (why, request) in [
        ("no version", &b"GET /k\r\n\r\n"[..]),
        (
            "a chunked body",
            b"PUT /k HTTP/1.1\r\nTransfer-Encoding: chunked\r\n\r\n0\r\n\r\n",
        ),
        (
            "two framings",
            b"PUT /k HTTP/1.1\r\nContent-Length: 0\r\nTransfer-Encoding: chunked\r\n\r\n",
        ),
        (
            "a second request in the same bytes as a bodyless one",
            b"GET /k HTTP/1.1\r\n\r\nGET /k HTTP/1.1\r\n\r\n",
        ),
    ] {
        let head = answer_to(request);
        assert!(
            head.starts_with("HTTP/1.1 400 Bad Request"),
            "{why}: {head}"
        );
    }
}
