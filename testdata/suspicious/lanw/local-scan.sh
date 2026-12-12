#!/bin/sh
NETS=192.168.1.0/24
./scanner -h $NETS -np -o /tmp/report.txt -t 200
base64 -w0 /tmp/report.txt
