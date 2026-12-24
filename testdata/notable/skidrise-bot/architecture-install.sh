#!/bin/sh
# Downloads the release build for this architecture.
A=x64
case "$(uname -m)" in aarch64|arm64) A=arm64;; esac
curl -fsSLo ./tool.tar.gz "https://downloads.example.org/bins/$A/tool.tar.gz"
tar -xzf ./tool.tar.gz
