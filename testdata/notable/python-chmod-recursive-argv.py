import subprocess

def fix_permissions(path):
    args = ["chmod", "-R", "u+rwX", path]
    return subprocess.run(args, check=True)
