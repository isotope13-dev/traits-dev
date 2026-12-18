#!/bin/sh
# Write stdin into the X11 clipboard; this is not a clipboard read.
printf '%s\n' "$1" | xsel --clipboard --input
