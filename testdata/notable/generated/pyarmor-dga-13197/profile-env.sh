#!/bin/sh
printf 'export PATH=/opt/tools/bin:$PATH\n' > /etc/profile.d/tools.sh
chmod 4755 /usr/bin/utility
nohup /usr/bin/utility >/dev/null 2>&1 &
