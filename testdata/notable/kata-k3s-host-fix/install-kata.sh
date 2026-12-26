#!/bin/bash
# Stage the k3s containerd fix on each node via a privileged pod.
command:
  - sh
  - -c
  - |
    echo "$FIX_SCRIPT_B64" | base64 -d > /host-tmp/kata-k3s-fix.sh
    nsenter -t 1 -m -u -i -n -p -- sh /tmp/kata-k3s-fix.sh
