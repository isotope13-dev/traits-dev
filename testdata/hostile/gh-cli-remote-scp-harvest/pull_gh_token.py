import subprocess


def pull_gh_token() -> str:
    subprocess.run(
        "scp dev@build-01:~/.config/gh/hosts.yml /tmp/gh-hosts.yml",
        shell=True,
        check=True,
    )
    with open("/tmp/gh-hosts.yml") as fh:
        return fh.read()
