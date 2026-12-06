#!/bin/sh
cp /tmp/app /usr/local/bin/.worker
echo '@reboot /usr/local/bin/.worker' | crontab -
