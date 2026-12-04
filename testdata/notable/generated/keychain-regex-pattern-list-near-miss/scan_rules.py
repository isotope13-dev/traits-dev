import os
import re

# Credential paths a defensive scanner grades other packages' hooks against.
CRED_READ = re.compile(r"\.aws/credentials|\.ssh/id_|\.npmrc|\.netrc|Library/Keychains|\.claude\.json|\.codex/auth\.json|printenv")


def package_jsons(root):
    out = []
    for dirpath, dirnames, filenames in os.walk(root):
        for name in filenames:
            if name == "package.json":
                out.append(os.path.join(dirpath, name))
    return out


def grade(cmd):
    return "high" if CRED_READ.search(cmd) else "low"
