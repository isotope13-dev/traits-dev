#!/bin/sh
export HOME="$(mktemp -d)"
trap 'rm -rf "$HOME"' EXIT
