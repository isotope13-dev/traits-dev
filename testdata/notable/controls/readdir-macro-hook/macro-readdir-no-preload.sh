#!/bin/sh
# Generates a readdir wrapper for a local test harness; nothing is installed.
cat > /tmp/harness-wrap.c <<'C'
#include <dirent.h>
HOOK(readdir, dirent)
C
