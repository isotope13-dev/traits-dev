#!/bin/sh
mkdir -p /tmp/report
cp ./input.elf /tmp/report/
readelf -h ./input.elf
