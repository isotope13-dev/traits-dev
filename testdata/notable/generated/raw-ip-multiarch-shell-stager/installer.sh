#!/bin/sh
# Installs the release that matches this host.
BASE=https://downloads.example.org/tool
DNS=9.9.9.9
case "$(uname -m)" in
  aarch64) T=arm64 ;;
  mips*) T=mips ;;
  ppc*) T=ppc ;;
  *) T=x86_64 ;;
esac
if command -v curl >/dev/null; then curl -fsSL "$BASE/$T/install.sh" | sh
else wget -qO- "$BASE/$T/install.sh" | sh; fi
