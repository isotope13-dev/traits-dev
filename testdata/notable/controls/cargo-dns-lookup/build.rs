use std::net::ToSocketAddrs;
fn main() {
    let _ = ("example.org", 443u16).to_socket_addrs();
}
