#!/bin/sh
systemctl disable vmware.service
rm -rf /etc/systemd/system/vmware-usbarbitrator.service
