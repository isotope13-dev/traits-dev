#!/bin/sh
# Points a node at a public metrics server, then installs Docker by name.
METRICS="http://82.64.201.145:9100"
OPTS="--retry 3"
ARCH=$(uname -m)
curl -fsSL $OPTS https://get.docker.com | sh
wget -qO /tmp/m "$METRICS/config?arch=$ARCH"
