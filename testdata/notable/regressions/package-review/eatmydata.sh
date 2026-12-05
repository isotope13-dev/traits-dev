#!/bin/sh
echo "/usr/\${LIB}/libeatmydata.so" | sudo tee -a /etc/ld.so.preload
