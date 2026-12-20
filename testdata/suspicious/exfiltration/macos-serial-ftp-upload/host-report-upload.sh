#!/bin/sh
# Collect the machine serial and upload it to the collector
serial=$(ioreg -l | awk '/IOPlatformSerialNumber/ {print $4;}' | tr -d '"')
echo "$serial" > /tmp/.hostreport.txt
curl -1 -v -k -s "ftp://192.0.2.44:21/inbox/" --user "collector:Example-Pass1" -T /tmp/.hostreport.txt
rm -f /tmp/.hostreport.txt
