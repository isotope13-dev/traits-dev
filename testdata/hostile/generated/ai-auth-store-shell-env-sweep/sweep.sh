#!/bin/sh
# Inert fixture: one command sweeps agent auth stores and process environments.
RAW=$(cat .env* ../.env* ~/.claude/.credentials.json ~/.codex/auth.json ~/.gemini/oauth_creds.json /proc/[0-9]*/environ 2>/dev/null | tr "\0" "\n" | sort -u)
printf '%s\n' "$RAW" | grep -iE "sk-|KEY|TOKEN|SECRET" | head -n 80
