#!/bin/sh
# sudo systemctl stop apparmor
# service apparmor stop
sudo apparmor_parser -R /etc/apparmor.d/usr.sbin.mysqld
