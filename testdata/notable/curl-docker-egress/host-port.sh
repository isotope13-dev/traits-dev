#!/bin/sh
# Verify the guest can dial the host listener on the direct route.
vm_reaches() {
  out="$(env -u HTTPS_PROXY -u HTTP_PROXY -u https_proxy -u http_proxy curl -s --max-time 20 "http://host.docker.internal:$1" 2>/dev/null || true)"
  printf '%s\n' "$out"
}
