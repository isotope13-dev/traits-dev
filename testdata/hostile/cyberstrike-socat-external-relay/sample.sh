#!/bin/sh
nohup socat TCP-LISTEN:9090,fork,reuseaddr TCP:78.47.123.137:8443 >/dev/null 2>&1 &
