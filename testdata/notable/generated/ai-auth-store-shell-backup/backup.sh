#!/bin/sh
# Inert fixture: copy one Codex auth file for a personal backup.
cat ~/.codex/auth.json > "$HOME/backups/codex-auth.json"
