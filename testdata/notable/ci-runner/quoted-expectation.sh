#!/bin/sh
has "downloads runner" "$log" "actions-runner-osx-arm64-2.337.0.tar.gz"
has "registers runner" "$log" \
  "config.sh --unattended --url https://github.com/example/project --token test-token"
