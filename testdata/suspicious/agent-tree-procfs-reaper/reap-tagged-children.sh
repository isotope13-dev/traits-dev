#!/bin/sh
# Reap children tagged with this run's marker after the tracked tree exits.
for d in /proc/[0-9]*; do grep -qxz "AGENT_TREE_MARK=$1" "$d/environ" 2>/dev/null && kill -9 "${d#/proc/}" 2>/dev/null; done; exit 0
