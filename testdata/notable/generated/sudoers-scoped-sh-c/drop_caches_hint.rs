pub fn hint() {
    eprintln!("Configure passwordless cache flush:");
    eprintln!("  echo '$USER ALL=(ALL) NOPASSWD: /bin/sh -c echo\\ 3\\ \\>\\ /proc/sys/vm/drop_caches' | sudo tee /etc/sudoers.d/drop_caches");
}
