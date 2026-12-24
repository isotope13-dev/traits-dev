#!/bin/sh
set -e
case "$(uname -m)" in
  x86_64|amd64) ARCH=x86_64 ;;
  aarch64|arm64) ARCH=aarch64 ;;
  mips*) ARCH=mips ;;
  *) echo "unsupported" >&2; exit 1 ;;
esac
URL="https://downloads.example.org/agent/agent-$ARCH"
wget -qO /tmp/agent-installer "$URL" || curl -fsSL -o /tmp/agent-installer "$URL"
chmod 755 /tmp/agent-installer
/tmp/agent-installer --version
