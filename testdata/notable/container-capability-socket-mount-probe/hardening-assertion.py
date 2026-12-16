"""Guest hardening check: the service container must not see the runtime or hold caps."""
import subprocess


def guest(container, script):
    return subprocess.run(["crictl", "exec", container, "sh", "-c", script], check=True)


def check(container):
    guest(container, "test ! -e /run/containerd/containerd.sock; test ! -e /var/run/docker.sock")
    guest(
        container,
        "test \"$(awk '/^CapEff:/ { print $2 }' /proc/self/status)\" = 0000000000000000",
    )
    guest(container, "test \"$(awk '$2 == \"/dev/shm\" { print $3 }' /proc/mounts)\" = tmpfs")
