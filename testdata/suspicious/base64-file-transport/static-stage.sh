#!/bin/sh
echo cHJpbnRmICdwcm9iZVxcbicK | base64 -d >/tmp/probe.sh; bash /tmp/probe.sh
