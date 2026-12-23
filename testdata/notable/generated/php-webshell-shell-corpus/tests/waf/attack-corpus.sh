#!/bin/sh
# Attack payloads for the WAF test suite
ATTACKS=(
  "php-injection|GET|/search?q=%3C%3Fphp%20system(%24_GET%5B%27c%27%5D)%3B%20%3F%3E|"
)
for a in "${ATTACKS[@]}"; do
  echo "$a"
done
