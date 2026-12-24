// Near miss: a daemon helper that points stdio at /dev/null. It dials no
// socket and spawns no shell, so the socket-stdio source templates must not
// fire on it.
use std::fs::File;
use std::os::unix::io::AsRawFd;

pub fn detach_stdio(devnull: &File) {
    let fd = devnull.as_raw_fd();
    unsafe {
        libc::dup2(fd, 0);
        libc::dup2(fd, 1);
        libc::dup2(fd, 2);
    }
}

pub fn run_status(cmd: &str) -> std::io::Result<std::process::ExitStatus> {
    std::process::Command::new("/bin/sh").arg("-c").arg(cmd).status()
}
