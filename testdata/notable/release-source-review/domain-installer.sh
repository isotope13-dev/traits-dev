#!/bin/sh
# Public DNS configuration is unrelated to the installer download.
DNS=168.63.129.16
arch=$(uname -m)
case "$arch" in
    x86_64) arch=amd64 ;;
    aarch64) arch=arm64 ;;
esac
url="https://downloads.example.org/tool-$arch"
out="./tool-$arch"
curl -fsSL "$url" -o "$out"
chmod +x "$out"
"$out" --version
