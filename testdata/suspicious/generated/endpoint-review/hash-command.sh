#!/bin/sh
digest=$(printf %s "$payload" | sha256sum)
if [ "$digest" = "$expected" ]; then
  bash -ec "$payload"
fi
