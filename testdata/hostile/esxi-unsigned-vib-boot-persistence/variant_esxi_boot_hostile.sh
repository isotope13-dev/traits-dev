#!/bin/sh
esxcli system settings advanced set -o /User/execInstalledOnly -i 0
esxcli software acceptance set --level=CommunitySupported
esxcli software vib install -v /tmp/implant.vib --no-sig-check --force
echo '/opt/implant/run.sh &' >> /etc/rc.local.d/local.sh
/sbin/auto-backup.sh
