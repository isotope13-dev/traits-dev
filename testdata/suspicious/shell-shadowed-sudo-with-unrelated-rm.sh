#!/bin/sh
sudo() { printf '%s\n' "$*"; }
sudo rm -rf /*; rm -f /tmp/harmless
