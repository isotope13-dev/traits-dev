#!/bin/sh
mkdir -p /tmp/out
cp ./file /tmp/out/file
readelf -h /tmp/out/file
