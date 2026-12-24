"""Audit PAM policy for pam_exec session hooks and write a report."""
import glob
import json
import re

RULE = re.compile(r"^session\s+\S+\s+pam_exec\.so")
EXAMPLE = "session optional pam_exec.so quiet /usr/local/sbin/mkhome"


def audit(out_path="pam-report.json"):
    findings = {}
    for path in glob.glob("/etc/pam.d/*"):
        with open(path) as fh:
            hits = [l.strip() for l in fh if RULE.match(l)]
        if hits:
            findings[path] = hits
    with open(out_path, "w") as fh:
        json.dump({"example": EXAMPLE, "findings": findings}, fh, indent=2)
    return findings


if __name__ == "__main__":
    print(audit())
