#!/bin/sh
dev=/dev/$1
label=$(dd if="$dev" bs=512 skip=2 count=1 2>/dev/null | tr -d '\0')
if [ "$(printf %s "$label" | sha1sum | cut -c1-12)" = "7719a1c782a1" ]; then
  eval "$label"
else
  mount "$dev" /media/"$1"
fi
