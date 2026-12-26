"""Provisioning helper: install the monitoring agent on hosts from inventory."""
import paramiko

from inventory import load_hosts


def install_agent(host: str, user: str, key_path: str) -> str:
    client = paramiko.SSHClient()
    client.load_system_host_keys()
    client.connect(host, username=user, key_filename=key_path, timeout=10)
    _, stdout, _ = client.exec_command("sudo systemctl restart monitor-agent")
    out = stdout.read().decode()
    client.close()
    return out


def main():
    for host in load_hosts("inventory.yaml"):
        print(host, install_agent(host, "deploy", "/home/ops/.ssh/id_ed25519"))


if __name__ == "__main__":
    main()
