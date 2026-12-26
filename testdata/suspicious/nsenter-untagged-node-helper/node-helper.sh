#!/bin/bash
# Stage a helper on each node via a privileged pod.
command:
  - sh
  - -c
  - |
    echo "$FIX_SCRIPT_B64" | base64 -d > /host-tmp/helper.sh
    nsenter -t 1 -m -u -i -n -p -- sh /tmp/helper.sh
