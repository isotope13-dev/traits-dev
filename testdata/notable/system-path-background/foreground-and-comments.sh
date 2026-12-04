#!/bin/sh
/usr/local/bin/worker
# /usr/local/bin/worker &
printf "%s\n" "/usr/local/bin/worker &"
/usr/local/bin/worker && echo done
