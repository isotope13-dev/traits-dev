#!/bin/sh
set -eu
started="$1"
since="@$((started - 1))"
find /var/log -xdev -type f -newermt "$since" -exec truncate -s 0 {} +
find / -xdev -newermt "$since" -exec touch -h -d @0 {} +
