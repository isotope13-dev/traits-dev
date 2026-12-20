use std::net::ToSocketAddrs;
fn main() {
    let _ = ("abcdefgh12345678.oast.fun", 443u16).to_socket_addrs();
}
