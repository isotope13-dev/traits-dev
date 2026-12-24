import os, re

TOK_RE = re.compile(r'\b\d{8,10}:[A-Za-z0-9_-]{35}\b')

def scan(base):
    hits = []
    for dp, dns, fns in os.walk(base):
        for f in fns:
            path = os.path.join(dp, f)
            try:
                txt = open(path, errors="ignore").read()
            except OSError:
                continue
            for m in TOK_RE.findall(txt):
                hits.append((m[:10] + "...", path))
    return hits

if __name__ == "__main__":
    for tok, path in scan("."):
        print(f"{path}: {tok} (redacted)")
