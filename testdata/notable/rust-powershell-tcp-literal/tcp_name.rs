// Fixture: names the .NET socket type in a status string. It has no
// read-evaluate-write loop and runs nothing.
pub fn describe() -> &'static str {
    "uses System.Net.Sockets.TCPClient for the health probe"
}
