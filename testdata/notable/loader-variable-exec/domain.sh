#!/bin/sh
# Universal p2s installer - hybrid shell/PowerShell
# Works on: Linux/macOS (sh), Windows (PowerShell)
# Usage: curl -fsSL http://downloads.example.org/static/install | sh
#        iwr -useb http://downloads.example.org/static/install | iex

# Detect PowerShell
if [ -n "$PSVersionTable" ] || command -v pwsh >/dev/null 2>&1; then
    # We're in PowerShell - delegate to PowerShell section
    : <<'POWERSHELL_EOF'
    # PowerShell section
    $ErrorActionPreference = "Stop"
    $BASE = "http://downloads.example.org/static"
    $OUT = Join-Path $env:TEMP "p2s_deface.exe"
    if ($env:PROCESSOR_ARCHITECTURE -eq "ARM64") { $URL = "$BASE/v2b" } else { $URL = "$BASE/v1b" }
    Write-Host "Downloading $URL -> $OUT"
    if (Get-Command curl.exe -ErrorAction SilentlyContinue) { curl.exe -fsSL $URL -o $OUT } else { Invoke-WebRequest $URL -OutFile $OUT -UseBasicParsing }
    Write-Host "Running $OUT"
    & $OUT
    exit
POWERSHELL_EOF
    # If we reach here, we're in shell, not PowerShell
fi

# Shell section (Linux/macOS/BSD/WSL/Git Bash)
set -eu
BASE="http://downloads.example.org/static"
OUT="/tmp/p2s_deface"
ARCH="$(uname -m 2>/dev/null || echo x86_64)"
case "$ARCH" in
    x86_64|amd64) URL="$BASE/v1a" ;;
    aarch64|arm64) URL="$BASE/v2a" ;;
    armv7l|armhf) URL="$BASE/v2a" ;;
    *) echo "Unsupported arch: $ARCH" >&2; exit 1 ;;
esac
echo "Downloading $URL -> $OUT"
if command -v curl >/dev/null 2>&1; then
    curl -sSL "$URL" -o "$OUT" || { echo "curl failed"; exit 1; }
elif command -v wget >/dev/null 2>&1; then
    wget -q -O "$OUT" "$URL" || { echo "wget failed"; exit 1; }
else
    echo "Need curl or wget" >&2; exit 1
fi
chmod 0755 "$OUT"
echo "Running $OUT"
exec "$OUT"