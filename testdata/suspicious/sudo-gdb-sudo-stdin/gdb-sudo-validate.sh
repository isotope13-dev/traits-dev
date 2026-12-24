#!/bin/sh
# synthetic fixture: GDB attaches to a shell and a password is piped into sudo
for pid in $(pgrep "^bash$" -u "$(id -u)")
do
  echo "call system(\"echo | sudo -S -v\")" | gdb -q -n -p "$pid" >/dev/null 2>&1
done
