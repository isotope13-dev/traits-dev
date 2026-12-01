#!/bin/bash
source "$(grep -m1 "^bazel_tools/tools/bash/runfiles/runfiles.bash " "$RUNFILES_MANIFEST_FILE" | cut -d " " -f 2-)"
touch ext/$'umlauts\x41\xCC\x88\x4F\xCC\x88'
