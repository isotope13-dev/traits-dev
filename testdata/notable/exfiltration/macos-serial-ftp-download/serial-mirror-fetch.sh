#!/bin/sh
# Fetch the mirror index and print the machine serial for the log
serial=$(ioreg -l | awk '/IOPlatformSerialNumber/ {print $4;}' | tr -d '"')
curl -s ftp://192.0.2.80/pub/index.txt -o index.txt
echo "serial $serial"
