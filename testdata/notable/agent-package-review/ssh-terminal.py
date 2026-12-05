"""Present the local SSH login on a PTY. The operating system authenticates the user."""
import fcntl
import os
from pathlib import Path
import pty
import pwd
import select
import signal
import socket
import struct
import sys
import tempfile
import termios
from contextlib import suppress


def known_hosts():
    lines = []
    for path in Path('/etc/ssh').glob('ssh_host_*_key.pub'):
        with suppress(OSError):
            fields = path.read_text().split()
            if len(fields) >= 2:
                lines.append('127.0.0.1 ' + ' '.join(fields[:2]))
    return '\n'.join(lines) + '\n' if lines else ''


def resize(fd, cols, rows):
    if 1 <= cols <= 1000 and 1 <= rows <= 1000:
        fcntl.ioctl(fd, termios.TIOCSWINSZ, struct.pack('HHHH', rows, cols, 0, 0))


def login(path, cols, rows):
    user = pwd.getpwuid(os.getuid()).pw_name
    pid, master = pty.fork()
    if pid == 0:
        resize(0, cols, rows)
        # Use only an interactive account login. Never inherit a service key or agent.
        os.execve('/usr/bin/ssh', ['ssh', '-F', '/dev/null', '-tt', '-e', 'none',
                  '-o', 'PubkeyAuthentication=no', '-o', 'IdentityAgent=none',
                  '-o', 'PreferredAuthentications=keyboard-interactive,password',
                  '-o', 'ClearAllForwardings=yes', '-o', 'ForwardAgent=no',
                  '-o', 'ForwardX11=no', '-o', 'StrictHostKeyChecking=yes',
                  '-o', 'GlobalKnownHostsFile=/dev/null', '-o', 'UserKnownHostsFile=' + path,
                  '-o', 'ConnectTimeout=8', '-l', user, '127.0.0.1'],
                  {'PATH': '/usr/bin:/bin', 'TERM': 'xterm-256color', 'LC_ALL': 'C'})
    try:
        control = b''
        while True:
            ready, _, _ = select.select([0, 3, master], [], [])
            for fd in ready:
                data = os.read(fd, 32768)
                if not data:
                    return
                if fd == 3:
                    control += data
                    while len(control) >= 4:
                        resize(master, *struct.unpack('!HH', control[:4]))
                        control = control[4:]
                else:
                    dest = 1 if fd == master else master
                    while data:
                        data = data[os.write(dest, data):]
    finally:
        os.close(master)
        with suppress(ProcessLookupError):
            os.kill(pid, signal.SIGKILL)
        os.waitpid(pid, 0)


if __name__ == '__main__':
    keys = known_hosts()
    if not keys or not os.access('/usr/bin/ssh', os.X_OK) or os.getuid() == 0:
        sys.exit(1)
    if sys.argv[1:] == ['--check']:
        with socket.create_connection(('127.0.0.1', 22), timeout=1):
            pass
    else:
        def stop(*_):
            raise SystemExit(0)

        signal.signal(signal.SIGTERM, stop)
        with tempfile.NamedTemporaryFile(mode='w') as hosts:
            hosts.write(keys)
            hosts.flush()
            try:
                login(hosts.name, int(sys.argv[1]), int(sys.argv[2]))
            except OSError as error:
                if error.errno != 5:  # PTY EOF on Linux.
                    raise
