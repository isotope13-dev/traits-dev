#!/bin/sh
set -eu
# Adds a tool shell integration to the zsh startup file.
SHELL_NAME=zsh
integration="eval \"\$(command demo-tool init-shell $SHELL_NAME)\""
{
  printf '\n'
  printf '%s\n' "$integration"
} >>"$HOME/.zshrc"
