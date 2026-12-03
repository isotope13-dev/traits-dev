#!/bin/sh
sudo() { printf '%s\n' "$*"; }
sudo rm --no-preserve-root -r /
