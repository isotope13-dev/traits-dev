#!/bin/bash
set -euo pipefail
# Replace the Kata RPM on one cluster node during CI.
node="worker-0"
install_output=$(oc debug -n default "${node}" -- nsenter -a -t 1 bash -c \
    "ostree admin unlock --hotfix && rpm -Uvh /var/local/kata-containers.rpm && systemctl restart crio" 2>&1)
echo "${install_output}"
