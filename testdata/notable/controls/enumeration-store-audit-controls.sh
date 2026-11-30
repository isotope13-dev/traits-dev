#!/bin/sh
# Report whether common Chromium extension stores are readable without opening them.
for profile in \
  "$HOME/.config/google-chrome/Default" \
  "$HOME/.config/chromium/Default"; do
  store="$profile/Local Extension Settings"
  if [ -d "$store" ]; then
    if [ -r "$store" ]; then
      printf 'store readable (contents not inspected): %s\n' "$store"
    else
      printf 'store not readable: %s\n' "$store"
    fi
  fi
done
