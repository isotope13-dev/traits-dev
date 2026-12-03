#!/bin/sh
curl --resolve vendor.dev:443:8.8.8.8 file:///usr/local/bin/script -o /tmp/setup
chmod +x /tmp/setup
