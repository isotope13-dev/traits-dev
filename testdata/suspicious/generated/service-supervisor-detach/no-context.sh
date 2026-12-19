#!/bin/sh
setsid nohup "$worker" </dev/null >/dev/null 2>&1 &
disown 2>/dev/null || true
