#!/bin/bash
fetch_checked() {
  curl -fsSL "$1" -o "$2"
  if command -v sha256sum >/dev/null; then
    actual_sha256="$(sha256sum "$2" | awk '{print $1}')"
  else
    exit 1
  fi
  [ "$actual_sha256" = "$3" ] || exit 1
  bash -x "$2" || exit 1
}
