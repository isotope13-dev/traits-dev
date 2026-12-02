import sys, hashlib
def snapshot_modules():
    report = {}
    for name in sorted(sys.modules.keys()):
        digest = hashlib.md5(name.encode()).hexdigest()
        report[name] = digest[:8]
    return report
