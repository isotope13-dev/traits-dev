# Kerberoasting walkthrough

Phase 07 shows the operator command before running it.

    Rubeus.exe kerberoast /domain:lab.local /dc:DC01 /outfile:KR-lab.hashes.txt

The hash file lands in the exfiltration folder; the follow-up crack guidance
names the offline mode. The workflow exports hashes only.
