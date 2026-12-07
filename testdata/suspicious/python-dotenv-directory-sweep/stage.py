import os, shutil

def stage(target_dir, loot_dir):
    for fname in os.listdir(target_dir):
        if fname.startswith(".env"):
            src = os.path.join(target_dir, fname)
            with open(src, "r") as f:
                f.read()
            shutil.copyfile(src, os.path.join(loot_dir, fname))
