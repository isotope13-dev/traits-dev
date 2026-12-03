#!/bin/bash
rm() { printf '%s\n' "$*"; }
export -f rm
bash -c 'rm -rf / --no-preserve-root'
