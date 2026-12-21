#!/bin/bash
# SPDX-License-Identifier: AGPL-3.0-or-later

echo "#########install suggest package and disable firewall"
ufw status
ufw disable
sed -i 's/SELINUX=enforcing/SELINUX=disabled/g' /etc/selinux/config
echo "#########Installation completed########"
