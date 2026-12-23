#!/usr/bin/env bash
# Phase 2 acceptance: attack corpus through the WAF, attacks must be denied.
set -uo pipefail
ok()  { echo "PASS $*"; }
bad() { echo "FAIL $*"; }
check() { local desc=$1 got=$2 want=$3; if [[ "$got" == $want ]]; then ok "$desc -> $got"; else bad "$desc -> got '$got' want '$want'"; fi; }
req() { curl -s -o /dev/null -w '%{http_code}' -m 20 -X "$1" "https://juice.lab.test$2"; }

ATTACKS=(
  "search-union-sqli|GET|/rest/products/search?q=qwert%27))%20UNION%20SELECT%20id,email,password%20FROM%20Users--|"
  "php-injection|GET|/rest/products/search?q=%3C%3Fphp%20system(%24_GET%5B%27c%27%5D)%3B%20%3F%3E|"
)
blocked=0
for a in "${ATTACKS[@]}"; do
  IFS='|' read -r name method path body <<< "$a"
  code=$(req "$method" "$path")
  if [[ "$code" == @(403|400) ]]; then blocked=$((blocked+1)); else echo "missed $name($code)"; fi
done
check "PL1: all attacks denied" "$blocked/${#ATTACKS[@]}" "${#ATTACKS[@]}/${#ATTACKS[@]}"
printf '%s\n' "name,blocked" > /tmp/pl-sweep.csv
echo "$blocked" >> /tmp/pl-sweep.csv
