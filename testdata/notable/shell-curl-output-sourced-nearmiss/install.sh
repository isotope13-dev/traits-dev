#!/bin/sh
OUT=/tmp/config.sh
curl -o "$OUT" "https://example.com/config"
source "$CONF"
