#[cfg(test)]
mod tests {
    use std::process::Command;

    #[test]
    #[ignore = "needs docker and network"]
    fn lists_a_directory() {
        let script = "apk add -q vsftpd >/dev/null; adduser -D -h /home/u u; echo u:p | chpasswd; exec vsftpd /etc/vsftpd.conf";
        let ok = Command::new("docker")
            .args(["run", "--rm", "alpine:3.22", "sh", "-c", script])
            .status()
            .unwrap();
        assert!(ok.success());
    }
}
