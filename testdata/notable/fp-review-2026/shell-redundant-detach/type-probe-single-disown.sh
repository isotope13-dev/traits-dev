#!/bin/sh
# Daemon launcher: probe for the disown builtin, then detach once.
if [ "$RUN_AS_USER" ] ; then
  su - "$GERRIT_USER" -s /bin/sh -c "
    $RUN_EXEC $RUN_ARGS </dev/null >/dev/null 2>&1 &
    PID=\$! ;
    disown ;
    echo \$PID >\"$GERRIT_PID\""
else
  $RUN_EXEC $RUN_ARGS </dev/null >/dev/null 2>&1 &
  PID=$!
  type disown >/dev/null 2>&1 && disown
  echo $PID >"$GERRIT_PID"
fi
