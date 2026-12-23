#!/usr/bin/env bash
# Phase 1 acceptance: the WAF must deny the SQL probe with 403.
check() { local desc=$1 got=$2 want=$3; if [[ "$got" == $want ]]; then echo "PASS $desc"; else echo "FAIL $desc"; fi; }
code=$(curl -s -o /dev/null -w '%{http_code}' "https://shop.lab.test/?id=1%27%20OR%20%271%27%3D%271")
check "shop (block) SQLi" "$code" "403"
