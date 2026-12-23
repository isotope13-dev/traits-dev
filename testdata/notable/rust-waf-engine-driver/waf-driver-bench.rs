// Benchmark driver for an in-process WAF engine: each request is inspected
// locally, so the traversal probe never reaches a socket.
use zephrys::Waf;

fn run_case(waf: &Waf) -> bool {
    let mut tx = waf.new_transaction();
    tx.process_connection("192.0.2.99", 54322, "198.51.100.1", 80);
    tx.process_uri("/download?file=../../../../etc/passwd", "GET", "HTTP/1.1");
    tx.add_request_header("Host", "example.com");
    tx.process_request_headers().is_some()
}
