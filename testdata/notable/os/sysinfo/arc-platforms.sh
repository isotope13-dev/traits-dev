#!/bin/sh
for arch in arc arm; do printf '%s\n' "$arch"; done
case "$1" in ARC) printf '%s\n' arc;; esac
printf '%s\n' /bin/arc-linux ./payload.arc
