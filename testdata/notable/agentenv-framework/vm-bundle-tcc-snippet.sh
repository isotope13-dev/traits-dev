#!/bin/bash
# Fixture: documented macOS VM bundle TCC provisioning (not a stealth grant).
fail() { echo "agentenv-compose: $*" >&2; exit 1; }
pinned_python() {
  as_root mkdir -p /opt/agentenv
  ln -sf /opt/agentenv/python/bin/python3 /opt/agentenv/bin/python3
}