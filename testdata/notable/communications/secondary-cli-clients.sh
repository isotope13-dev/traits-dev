#!/bin/sh
busybox wget -O /tmp/a https://example.invalid/a
fetch -o /tmp/b https://example.invalid/b
ftpget host /tmp/c /c
tftp -g host
lwp-download https://example.invalid/d /tmp/d
