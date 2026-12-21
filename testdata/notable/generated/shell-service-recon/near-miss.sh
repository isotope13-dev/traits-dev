#!/bin/sh
ps aux | grep -E 'postgres|docker'
systemctl status kestra.service
ls /etc/systemd/system/*.service
