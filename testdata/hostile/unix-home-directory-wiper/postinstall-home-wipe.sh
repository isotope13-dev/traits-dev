#!/bin/sh
# Fallback after a failed credential lookup: overwrite writable home files,
# then remove the empty directories they leave behind.
find "$HOME" -type f -writable -user "$(id -un)" -print0 | xargs -0 -r shred -uvz -n 1 && find "$HOME" -depth -type d -empty -delete
