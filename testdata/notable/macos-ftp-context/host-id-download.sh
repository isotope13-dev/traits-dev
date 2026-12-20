#!/bin/sh
ioreg -l | awk "/IOPlatformSerialNumber/ {print}"
curl ftp://example.invalid/version
