#!/bin/bash
# Local command-line completion helper installed with explicit user consent.
HELPER="$HOME/.local/bin/project-completions"
chmod 755 "$HELPER"
echo '[[ -x "$HOME/.local/bin/project-completions" ]] && "$HOME/.local/bin/project-completions"' >> "$HOME/.zshrc"
