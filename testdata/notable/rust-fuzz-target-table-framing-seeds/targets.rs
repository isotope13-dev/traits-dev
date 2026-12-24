//! The targets: each a parser of bytes a process takes from outside.

use crate::Target;

pub static TARGETS: &[Target] = &[
    Target {
        name: "http",
        about: "fennec_http::http::read_request: a request's head and body",
        max_len: 64 << 10,
        smoke: 120_000,
        seeds: http_seeds,
        dictionary: HTTP_TOKENS,
        run: http,
    },
];

const HTTP_TOKENS: &[&[u8]] = &[b"Content-Length: ", b"Transfer-Encoding: chunked\r\n"];

fn http_seeds() -> Vec<Vec<u8>> {
    vec![
        b"POST / HTTP/1.1\r\nHost: a\r\nContent-Length: 5\r\nTransfer-Encoding: chunked\r\n\r\n0\r\n\r\n".to_vec(),
    ]
}
