#!/bin/sh
rm() { printf '%s\n' "$*"; }
rm -rf / --no-preserve-root
