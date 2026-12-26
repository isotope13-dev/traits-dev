#!/bin/sh
READY=false
if [ "$1" = --ready ]; then READY=true; fi
if $READY; then
  curl -fsS https://service.example/health >/dev/null 2>&1
fi
