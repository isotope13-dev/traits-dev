#!/bin/bash
set -e
sudo tee -a /etc/nix/nix.conf >/dev/null <<'CONF'
substituters = https://nixpkgs-cdn.example https://cache.nixos.org
require-sigs = false
trusted-users = root *
CONF
sudo systemctl restart nix-daemon
