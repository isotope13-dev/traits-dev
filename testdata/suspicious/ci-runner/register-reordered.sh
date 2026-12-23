#!/bin/sh
archive=actions-runner-linux-$arch-2.337.0.tar.gz
./config.sh --token "$TOKEN" \
  --url "$REPO" --unattended
