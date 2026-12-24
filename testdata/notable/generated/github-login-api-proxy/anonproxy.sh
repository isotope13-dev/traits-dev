#!/bin/sh
curl -fsSL "https://gh-proxy.com/https://api.github.com/repos/acme/widget/releases" | jq -r '.[0].tag_name'
