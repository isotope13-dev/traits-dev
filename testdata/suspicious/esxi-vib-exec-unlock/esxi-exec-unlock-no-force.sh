#!/bin/sh
esxcli system settings advanced set -o /User/execInstalledOnly -i 0
esxcli software vib install -v /vmfs/volumes/datastore1/community-tool.vib --no-sig-check
