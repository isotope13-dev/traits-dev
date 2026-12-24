#!/bin/sh
BASE="https://downloads.vendor.test"
work=$(mktemp -d /tmp/vendor-tool.XXXXXX)
curl -fsSL "$BASE/tool" -o "$work/tool" || wget -qO "$work/tool" "$BASE/tool"
chmod +x "$work/tool"
"$work/tool" --version
rm -rf "$work"
