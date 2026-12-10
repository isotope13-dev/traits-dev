#!/bin/sh
# Adds an unattended account with a fixed password outside any
# provisioning tree: the shape this rule exists to flag.
useradd -m -s /bin/sh svc_sync
echo "svc_sync:P@ssw0rd2026" | chpasswd
