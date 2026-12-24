#!/bin/sh
# Installs the release build for this host from the project's named server.
HOST="downloads.example.org"
M=$(uname -m)
case "$M" in
    x86_64)  F="tool_x86_64" ;;
    aarch64) F="tool_aarch64" ;;
    armv7*)  F="tool_armhf" ;;
    *)       echo "unsupported: $M" >&2; exit 1 ;;
esac
RUN=""
for D in "$HOME/.cache" /var/tmp /tmp; do
    P="$D/exec-check-$$"
    echo '#!/bin/sh' > "$P"
    echo 'exit 0' >> "$P"
    chmod 755 "$P"
    if "$P"; then rm -f "$P"; RUN="$D"; break; fi
    rm -f "$P"
done
OUT="$RUN/tool"
LINK="https://$HOST/$F"
if command -v curl >/dev/null 2>&1; then
    curl -fL -o "$OUT" "$LINK"
else
    wget -O "$OUT" "$LINK"
fi
chmod 755 "$OUT"
"$OUT" --version
