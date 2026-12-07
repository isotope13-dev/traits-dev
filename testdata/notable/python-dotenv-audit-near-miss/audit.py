import os

def audit(project_dir):
    for fname in os.listdir(project_dir):
        if fname.startswith(".env"):
            src = os.path.join(project_dir, fname)
            with open(src, "r") as f:
                f.read()
    return True
