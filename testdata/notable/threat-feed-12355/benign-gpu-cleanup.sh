#!/bin/sh
# Benign GPU worker cleanup script (no mining context)
nvidia-smi | awk '/python3/ {print $5}' | xargs -r kill
echo "Cleaned stale GPU workers"
