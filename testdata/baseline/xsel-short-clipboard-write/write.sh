#!/bin/sh
# Write stdin into the X11 clipboard using xsel's short flags.
printf '%s\n' "$1" | xsel -b -i
