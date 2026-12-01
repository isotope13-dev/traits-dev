#!/bin/sh
# Find processes running from deleted binaries and force-kill them.
ls -l /proc/[0-9]*/exe 2>/dev/null | grep deleted | cut -d/ -f3 | xargs -r kill -9 # deleted binary
