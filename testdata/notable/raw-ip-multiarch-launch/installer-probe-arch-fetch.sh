#!/bin/sh
# Installer that probes a public resolver, dispatches on arch and later fetches a
# release asset from a named host. The probe and the fetch are unrelated.
if curl -s -o /dev/null --max-time 4 http://1.1.1.1/; then echo online; fi
ARCH=$(uname -m)
case "$ARCH" in
  x86_64|amd64) B=amd64 ;;
  aarch64|arm64) B=arm64 ;;
  mips*) B=mips ;;
  *) B=generic ;;
esac
echo "detected $ARCH"
log() { echo "[install] $*"; }
log "checking prerequisites"
need() { command -v "$1" >/dev/null 2>&1 || { log "missing $1"; exit 1; }; }
need wget
need tar
need chmod
log "prerequisites ok"
mkdir -p /opt/tool/state
cd /opt/tool || exit 1
log "config directory ready"
rm -f /opt/tool/state/*.tmp
log "cleanup complete"
echo "step 9"
echo "step 10"
echo "step 11"
echo "step 12"
echo "step 13"
echo "step 14"
echo "step 15"
echo "step 16"
echo "step 17"
echo "step 18"
echo "step 19"
TAG=v1.2.3
REL="https://github.com/example-org/tool/releases/download/$TAG/tool-linux-$B.tar.gz"
OUT=/opt/tool/tool.tgz
wget -qO "$OUT" "$REL"
chmod +x "$OUT"
"$OUT" --version
