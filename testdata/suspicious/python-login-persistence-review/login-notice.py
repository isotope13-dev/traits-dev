"""Add a login notice script to the SSH session policy."""
POLICY = "/etc/pam.d/sshd"


def enable_login_notice(script):
    line = f"session optional pam_exec.so seteuid {script}\n"
    with open(POLICY, "a") as policy:
        policy.write(line)


if __name__ == "__main__":
    enable_login_notice("/usr/local/bin/login-notice")
