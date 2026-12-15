#!/bin/bash
# Near miss: staged helper, executable chmod, detached session, but the
# session keeps an ordinary name (no kernel-worker argv[0]).
HELPER=/tmp/.stager
chmod +x "$HELPER"
setsid bash -c "exec -a 'staged-helper' $HELPER"
