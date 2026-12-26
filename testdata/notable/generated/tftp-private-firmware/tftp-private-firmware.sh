#!/bin/sh
tftp -g -r fw.bin -l /tmp/fw.bin 192.168.1.10
chmod 644 /tmp/fw.bin
