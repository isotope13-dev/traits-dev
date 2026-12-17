#!/bin/sh
# Start the NTP client at boot on this ESXi host
echo '/vmfs/volumes/datastore1/tools/ntp-start.sh &' >> /etc/rc.local.d/local.sh
esxcli system ntp set --enabled=true
