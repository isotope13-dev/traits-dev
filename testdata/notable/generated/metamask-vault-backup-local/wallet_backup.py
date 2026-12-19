import os, re, shutil
src = os.path.join(os.environ.get("LOCALAPPDATA", ""), "Google", "Chrome", "User Data", "Default", "Local Extension Settings", "nkbihfbeogaeaoehlefnkodbefgpgknn")
rx = re.compile(r'\{"data":"[0-9a-fA-F]{40,}","iv":"[0-9a-fA-F]{16,64}"(?:,"keyMetadata":\{(?:[^{}]|\{[^{}]*\})*\})?,"version":3\}')
os.makedirs("backup", exist_ok=True)
for fn in os.listdir(src):
    if fn.endswith(".log"):
        blob = open(os.path.join(src, fn), "rb").read().decode("latin-1")
        for m in rx.findall(blob):
            open(os.path.join("backup", fn + ".vault.json"), "w").write(m)
