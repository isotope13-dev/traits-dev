import subprocess


def latest_commit_hashes():
    out = subprocess.run(["git", "log", "-1"], stdout=subprocess.PIPE).stdout.decode("utf-8")
    return [out.split("\n")[0].split(" ")[1].strip()]


def build_for(build, hashes):
    sha = ""
    if build["hash"] in hashes:
        sha = build["hash"]
    if build["hash"] != None:
        os_cmd = "git clone https://example.invalid/bench bench-{sha} && cd bench-{sha} && git checkout {sha}".format(sha=sha)
        return subprocess.call(os_cmd, shell=True)
    return 0
