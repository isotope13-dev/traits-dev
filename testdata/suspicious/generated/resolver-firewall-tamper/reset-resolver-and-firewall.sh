#!/bin/bash
set -e
sudo systemctl stop systemd-resolved
sudo cp /tmp/resolved.conf /etc/systemd/resolved.conf
sudo systemctl restart systemd-resolved
sudo iptables -t filter -F OUTPUT
sudo iptables -t filter -F DOCKER-USER
