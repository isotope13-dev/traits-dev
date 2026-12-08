#!/bin/zsh
check_rc() {
  local zshrc="${HOME}/.zshrc"
  if [[ -f "$zshrc" ]]; then
    print "zsh configuration present"
  fi
}
