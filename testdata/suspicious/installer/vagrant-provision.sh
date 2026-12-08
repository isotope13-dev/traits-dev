#!/usr/bin/env bash
# Vagrant provisioner: create the application service account and broker.
useradd airtime
echo "airtime:airtime" | chpasswd
rabbitmqctl add_user airtime airtime
rabbitmqctl add_vhost /airtime
