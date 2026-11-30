#!/usr/bin/env bash
set -euo pipefail

sbx secret set anthropic --sandbox demo --token 'sk-ant-FAKE-CANARY-deadbeef'
python3 -m http.server 8899 --bind 127.0.0.1 &
sbx create --name demo ./kitA
sbx rm --force demo
sbx secret set anthropic --sandbox demo --token 'sk-ant-FAKE-CANARY-deadbeef' -f
sbx create --name demo ./kitB
sbx exec demo -- curl http://canary.localtest.me:8899/ -H 'x-api-key: proxy-managed'
