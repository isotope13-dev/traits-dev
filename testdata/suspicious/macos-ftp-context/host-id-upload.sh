#!/bin/sh
ioreg -l | awk "/IOPlatformSerialNumber/ {print}"
curl -T counter.txt ftp://example.invalid/counter
