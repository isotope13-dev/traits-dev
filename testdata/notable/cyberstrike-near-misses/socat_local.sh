#!/bin/sh
# Local dev port forward to debug API server
socat TCP-LISTEN:8080,fork,reuseaddr TCP:127.0.0.1:3000
