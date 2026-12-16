#!/bin/sh
# Normalize command spellings before comparing two help transcripts.
norm() { sed -E 's#`promote (check|graduate|abandon)`#`TOOL \1`#g; s#`check`#`TOOL check`#g'; }
norm < "$1" > "$1.norm"
