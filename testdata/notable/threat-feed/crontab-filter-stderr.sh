#!/bin/sh
(crontab -l 2>/dev/null | grep -v monitor; echo "@reboot /usr/bin/monitor >/dev/null 2>&1") | crontab -
