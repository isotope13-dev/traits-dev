#!/bin/sh
checksum=$(sha256sum "$artifact" | cut -d' ' -f1)
if [ "$checksum" = "$expected" ]; then
  bash "$reader/helper.sh" "$artifact"
fi
