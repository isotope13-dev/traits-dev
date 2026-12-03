#!/bin/bash
sudo() { printf '%s\n' "$*"; }
export -f sudo
bash -c 'sudo rm -rf / --no-preserve-root'
