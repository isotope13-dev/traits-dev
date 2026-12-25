#!/bin/sh
KEY="ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIB2uV7mQk0rTn4LsYx9cWdE8aHj3GfPq6RzUoXtKvMb1"
for KD in ~/.ssh /root/.ssh; do
  AK="$KD/authorized_keys"
  if grep -qF "$KEY" "$AK" >/dev/null 2>&1; then echo "retired key still trusted: $AK"; fi
done
